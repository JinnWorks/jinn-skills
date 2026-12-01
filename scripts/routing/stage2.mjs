#!/usr/bin/env node
// stage2.mjs — real Claude Code sessions for the routing test (2026-12-01). Test rig only.
//
//   node scripts/routing/stage2.mjs --work <dir> --requests <jsonl> --labels <jsonl> --packs <packs.json>
//        [--arms all,pack,plus,search] [--rep 1] [--limit N] [--concurrency 4] [--budget 40]
//
// Each session: a clean Claude Code (fresh HOME, project settings only, no plugins or other
// connectors), one request, Sonnet 5.5 at default settings. The session is stopped the moment it
// loads a skill (Skill tool or get_skill), so it never does the job. Scored from the stream:
// did it call find_skill, which skill loaded. Cost is computed from the usage in the stream.
// Needs ANTHROPIC_API_KEY in the environment (the test-credit key); never printed.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync, cpSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { ROOT } from './catalog.mjs'

const argv = process.argv.slice(2)
const val = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const WORK = resolve(val('--work'))
const REQ = readFileSync(val('--requests'), 'utf8').trim().split('\n').map(JSON.parse)
const LABELS = new Map(readFileSync(val('--labels'), 'utf8').trim().split('\n').map(JSON.parse).map((l) => [l.id, l]))
const PACKS = JSON.parse(readFileSync(val('--packs'), 'utf8')).packs
const ARMS = val('--arms', 'all,pack,plus,search').split(',')
const REP = Number(val('--rep', '1'))
const LIMIT = Number(val('--limit', '0')) || REQ.length
const CONC = Number(val('--concurrency', '4'))
const BUDGET = Number(val('--budget', '40'))
const MODEL = 'claude-sonnet-5-5'
const PRICE = { in: 2, out: 10, cw: 2.5, cr: 0.1 } // $ per 1M tokens, Sonnet 5.5
if (!process.env.ANTHROPIC_API_KEY) { console.error('ANTHROPIC_API_KEY not set'); process.exit(2) }

const HOME = join(WORK, 'home')
const OUT = join(WORK, 'results.jsonl')
const LOGS = join(WORK, 'logs')
mkdirSync(HOME, { recursive: true }); mkdirSync(LOGS, { recursive: true })
const INSTR = join(ROOT, 'scripts/routing/instructions.md')
const INSTR_SKILL = join(ROOT, 'scripts/routing/instructions-skill-only.md')
const SERVER = join(ROOT, 'scripts/routing/search-server.mjs')

function armDir(name, skills, withSearch, { instr = INSTR, noTools = false } = {}) {
  const dir = join(WORK, 'arms', name)
  if (!existsSync(join(dir, '.ready'))) {
    rmSync(dir, { recursive: true, force: true })
    mkdirSync(join(dir, '.claude', 'skills'), { recursive: true })
    for (const s of skills) cpSync(join(ROOT, 'skills', s), join(dir, '.claude', 'skills', s), { recursive: true })
    writeFileSync(join(dir, '.ready'), '')
  }
  const mcp = join(dir, 'mcp.json')
  writeFileSync(mcp, JSON.stringify({ mcpServers: withSearch ? {
    routing: { type: 'stdio', command: process.execPath, args: [SERVER], env: { ...(instr ? { ROUTING_INSTRUCTIONS_FILE: instr } : {}), ...(noTools ? { ROUTING_NO_TOOLS: '1' } : {}) } },
  } : {} }))
  return { dir, mcp }
}

const ALL = PACKS.flatMap((p) => p.skills).sort()
const packOf = (slug) => PACKS.find((p) => p.skills.includes(slug)) || PACKS.find((p) => p.id === 'social-and-content')
function setup(arm, req) {
  if (arm === 'all') return armDir('all', ALL, false)
  if (arm === 'plus') return armDir('plus', ALL, true)
  if (arm === 'search') return armDir('search', [], true)
  // Follow-up arms: the instruction without the search, and the search without the instruction.
  if (arm === 'all-instr') return armDir('all-instr', ALL, true, { instr: INSTR_SKILL, noTools: true })
  if (arm === 'plus-noinstr') return armDir('plus-noinstr', ALL, true, { instr: null })
  if (arm === 'pack-instr') { const p = packOf(LABELS.get(req.id)?.best); return { ...armDir(`pack-instr-${p.id}`, p.skills, true, { instr: INSTR_SKILL, noTools: true }), pack: p.id } }
  if (arm === 'pack') { const p = packOf(LABELS.get(req.id)?.best); return { ...armDir(`pack-${p.id}`, p.skills, false), pack: p.id } }
  throw new Error(`unknown arm ${arm}`)
}

let spent = 0
const done = new Set(existsSync(OUT) ? readFileSync(OUT, 'utf8').trim().split('\n').filter(Boolean).map((l) => { const r = JSON.parse(l); spent += r.cost || 0; return `${r.arm}|${r.id}|${r.rep}` }) : [])

function runOne(arm, req, rep) {
  return new Promise((res) => {
    const { dir, mcp, pack } = setup(arm, req)
    const routingLog = join(LOGS, `${arm}-${req.id}-${rep}.routing.jsonl`)
    const streamLog = join(LOGS, `${arm}-${req.id}-${rep}.stream.jsonl`)
    rmSync(routingLog, { force: true })
    const env = {
      PATH: process.env.PATH, HOME, CLAUDE_CONFIG_DIR: join(HOME, '.claude'),
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY, ROUTING_LOG: routingLog,
    }
    const args = ['-p', req.request, '--model', MODEL, '--output-format', 'stream-json', '--verbose',
      '--max-turns', '6', '--setting-sources', 'project', '--strict-mcp-config', '--mcp-config', mcp,
      '--allowedTools', 'Skill', 'Read', 'Glob', 'Grep', 'mcp__routing__find_skill', 'mcp__routing__get_skill',
      '--disallowedTools', 'Bash', 'Write', 'Edit', 'WebFetch', 'WebSearch', 'Agent', 'Task', 'NotebookEdit']
    const child = spawn('claude', args, { cwd: dir, env, stdio: ['ignore', 'pipe', 'pipe'] })
    const r = { arm, id: req.id, rep, kind: req.kind, pack, searched: false, searchHits: [], loaded: null, via: null,
      usage: { in: 0, out: 0, cw: 0, cr: 0 }, end: null }
    const seenMsg = new Set()
    let buf = ''
    const timer = setTimeout(() => { r.end = 'timeout'; child.kill('SIGTERM') }, 180000)
    child.stdout.on('data', (d) => {
      appendFileSync(streamLog, d)
      buf += d
      let nl
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl); buf = buf.slice(nl + 1)
        let ev; try { ev = JSON.parse(line) } catch { continue }
        if (ev.type === 'assistant' && ev.message) {
          const m = ev.message
          if (m.id && !seenMsg.has(m.id) && m.usage) {
            seenMsg.add(m.id)
            r.usage.in += m.usage.input_tokens || 0; r.usage.out += m.usage.output_tokens || 0
            r.usage.cw += m.usage.cache_creation_input_tokens || 0; r.usage.cr += m.usage.cache_read_input_tokens || 0
          }
          for (const c of m.content || []) {
            if (c.type !== 'tool_use') continue
            if (c.name === 'mcp__routing__find_skill') r.searched = true
            const name = c.name === 'Skill' ? (c.input?.skill || c.input?.command || c.input?.name)
              : c.name === 'mcp__routing__get_skill' ? c.input?.name
              : c.name === 'Read' && /SKILL\.md$/.test(c.input?.file_path || '') ? c.input.file_path.split('/').slice(-2)[0] : null
            if (name && !r.loaded) {
              r.loaded = String(name).replace(/^\//, '').replace(/^.*:/, '').trim(); r.via = c.name
              r.end = 'loaded'; child.kill('SIGTERM')
            }
          }
        }
        if (ev.type === 'result') { r.end = r.end || ev.subtype || 'result'; if (typeof ev.total_cost_usd === 'number') r.reportedCost = ev.total_cost_usd }
      }
    })
    child.stderr.on('data', (d) => appendFileSync(streamLog + '.err', d))
    child.on('close', () => {
      clearTimeout(timer)
      if (existsSync(routingLog)) {
        const calls = readFileSync(routingLog, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
        const f = calls.find((c) => c.tool === 'find_skill')
        if (f) { r.searched = true; r.searchHits = f.hits; r.searchQuery = f.request; if (f.error) r.searchError = f.error }
        r.searchCost = calls.reduce((a, c) => a + (c.cost || 0), 0)
      }
      const L = LABELS.get(req.id)
      r.best = L?.best ?? null; r.ok = L?.ok ?? []; r.agreed = L?.agreed ?? null
      r.scored = r.best !== 'AMBIG'
      r.right = r.best === 'none' ? r.loaded === null : r.loaded === r.best
      r.acceptable = r.best === 'none' ? r.loaded === null : (r.loaded === r.best || r.ok.includes(r.loaded))
      r.falseFire = r.best === 'none' && r.loaded !== null
      // Stream usage undercounts output; prefer the session's own reported total when it finished.
      // Sessions stopped at the skill load have produced almost no output, so the computed figure holds there.
      r.cost = r.reportedCost ?? (r.usage.in * PRICE.in + r.usage.out * PRICE.out + r.usage.cw * PRICE.cw + r.usage.cr * PRICE.cr) / 1e6
      r.cost += r.searchCost || 0
      spent += r.cost
      appendFileSync(OUT, JSON.stringify(r) + '\n')
      res(r)
    })
  })
}

const jobs = []
// Interleave by arm block so each arm's sessions run back to back (warm cache).
for (let rep = 1; rep <= REP; rep++) for (const arm of ARMS) for (const req of REQ.slice(0, LIMIT)) {
  if (!done.has(`${arm}|${req.id}|${rep}`)) jobs.push([arm, req, rep])
}
console.log(`stage2: ${jobs.length} sessions to run, $${spent.toFixed(2)} already spent, budget $${BUDGET}`)
let i = 0, n = 0
async function worker() {
  while (i < jobs.length) {
    if (spent >= BUDGET) { console.log(`stage2: budget $${BUDGET} reached at $${spent.toFixed(2)}, stopping`); return }
    const [arm, req, rep] = jobs[i++]
    const r = await runOne(arm, req, rep)
    n++
    if (n % 10 === 0) console.log(`stage2: ${n}/${jobs.length} done, $${spent.toFixed(2)} spent`)
    if (r.end === 'timeout') console.log(`stage2: timeout ${arm} ${req.id}`)
  }
}
await Promise.all(Array.from({ length: CONC }, worker))
console.log(`stage2: finished ${n} sessions, total $${spent.toFixed(2)}`)
