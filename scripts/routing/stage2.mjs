#!/usr/bin/env node
// stage2.mjs — real Claude Code sessions for the routing test. Test rig only. See README.md here.
//
//   node scripts/routing/stage2.mjs --work <dir> --requests <jsonl> --labels <jsonl>
//        [--arms all,pack,plus,search] [--rep 1] [--limit N] [--concurrency 4] [--budget 40]
//        [--categories categories.json] [--connector-url <url>] [--connector-name jinn]
//        [--plugin-dir <dir>] [--dry-run]
//
// Each session: a clean Claude Code (fresh HOME, project settings only, no other connectors), one
// request, Sonnet 5.5 at default settings. The session is stopped the moment it loads a skill (Skill
// tool or get_skill), so it never does the job. Scored from the stream: did it call find_skill,
// which skill loaded. Cost is computed from the usage in the stream.
//
// Needs ANTHROPIC_API_KEY (never printed). The real-connector arms (real, real-installed, plugin)
// also need --connector-url and JINN_RIG_TOKEN. The token goes into the session's environment only:
// the MCP config file holds the literal ${JINN_RIG_TOKEN}, and every line this script prints or
// writes is scrubbed of the token's value. --dry-run builds the arm folders and configs and prints
// the commands without launching anything; it needs neither variable.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync, cpSync, rmSync, readdirSync, realpathSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { ROOT, loadSkills } from './catalog.mjs'
import { readEvent } from './stream.mjs'

// ---- token hygiene: nothing this process prints or writes may carry the token's value ----
const TOKEN_VAR = 'JINN_RIG_TOKEN'
const TOKEN = process.env[TOKEN_VAR] || ''
const scrub = (s) => (TOKEN ? String(s).split(TOKEN).join(`[${TOKEN_VAR}]`) : String(s))
const out = (...a) => console.log(scrub(a.join(' ')))
const die = (msg, code = 2) => { console.error(scrub(msg)); process.exit(code) }

const argv = process.argv.slice(2)
// A very short value cannot be scrubbed safely (it would match ordinary text), so refuse it.
if (TOKEN && TOKEN.length < 16) { console.error(`stage2: refusing to run: ${TOKEN_VAR} is under 16 characters, too few to scrub safely`); process.exit(2) }
if (TOKEN && argv.some((a) => a.includes(TOKEN))) die(`stage2: refusing to run: the token was passed on the command line. Set ${TOKEN_VAR} in the environment instead.`)
const val = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const DRY = argv.includes('--dry-run')
if (!val('--work') || !val('--requests') || !val('--labels')) die('usage: stage2.mjs --work <dir> --requests <jsonl> --labels <jsonl> [--arms ...] [--dry-run] (see README.md)')
const WORK = resolve(val('--work'))
const REQ = readFileSync(val('--requests'), 'utf8').trim().split('\n').map(JSON.parse)
const LABELS = new Map(readFileSync(val('--labels'), 'utf8').trim().split('\n').map(JSON.parse).map((l) => [l.id, l]))
// Groups are the catalog's categories (root categories.json, key `categories`, each with id + skills).
const CATS = JSON.parse(readFileSync(val('--categories', join(ROOT, 'categories.json')), 'utf8')).categories
const ARMS = val('--arms', 'all,pack,plus,search').split(',')
const REP = Number(val('--rep', '1'))
const LIMIT = Number(val('--limit', '0')) || REQ.length
const CONC = Number(val('--concurrency', '4'))
const BUDGET = Number(val('--budget', '40'))
const MODEL = 'claude-sonnet-5-5'
const PRICE = { in: 2, out: 10, cw: 2.5, cr: 0.1 } // $ per 1M tokens, Sonnet 5.5

const REAL_ARMS = new Set(['real', 'real-installed', 'plugin'])
const KNOWN = new Set(['all', 'pack', 'plus', 'search', 'all-instr', 'plus-noinstr', 'pack-instr', 'plugin-standin', ...REAL_ARMS])
for (const a of ARMS) if (!KNOWN.has(a)) die(`stage2: unknown arm ${a}. Arms: ${[...KNOWN].join(', ')}`)
const wantsReal = ARMS.some((a) => REAL_ARMS.has(a))

// ---- the real connector ----
const CONNECTOR_URL = val('--connector-url')
const CONNECTOR_NAME = val('--connector-name', 'jinn')
if (!/^[A-Za-z0-9_-]+$/.test(CONNECTOR_NAME)) die('stage2: --connector-name must be letters, digits, - or _')
if (wantsReal) {
  if (!CONNECTOR_URL) die('stage2: the real, real-installed and plugin arms need --connector-url <url>')
  let u
  try { u = new URL(CONNECTOR_URL) } catch { die('stage2: --connector-url is not a valid URL') }
  if (u.username || u.password || u.search) die('stage2: --connector-url must not carry credentials or a query string; the token comes from the environment')
  if (u.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(u.hostname)) die('stage2: --connector-url must be https (http only for localhost)')
  if (!DRY && !TOKEN) die(`stage2: ${TOKEN_VAR} is not set (the real-connector arms send it as a bearer token)`)
}

// ---- the plugin arm: skills from a plugin folder, loaded with --plugin-dir for each session ----
// Docs: https://code.claude.com/docs/en/plugins/create#load-a-plugin-from-a-directory-or-zip
// --plugin-dir takes a plugin root (the folder with .claude-plugin/plugin.json). Pointed at a
// marketplace root it does not read marketplace.json; a folder with marketplace.json and no
// plugin.json loads each plugin subfolder (Claude Code v2.1.281+). --strict-mcp-config skips a
// plugin's own MCP servers, so the plugin's connector entry (sign-in, which a headless session
// cannot do) is ignored and the bearer config below is used.
const PLUGIN_DIR = val('--plugin-dir') ? resolve(val('--plugin-dir')) : null
if (ARMS.includes('plugin') || ARMS.includes('plugin-standin')) {
  const docs = 'https://code.claude.com/docs/en/plugins/create#load-a-plugin-from-a-directory-or-zip'
  if (!PLUGIN_DIR) die(`stage2: the plugin arm needs --plugin-dir <plugin root> (${docs})`)
  if (!existsSync(PLUGIN_DIR)) die(`stage2: --plugin-dir ${PLUGIN_DIR} does not exist`)
  const hasPlugin = existsSync(join(PLUGIN_DIR, '.claude-plugin', 'plugin.json'))
  const hasMarket = existsSync(join(PLUGIN_DIR, '.claude-plugin', 'marketplace.json'))
  if (!hasPlugin && !hasMarket) die(`stage2: --plugin-dir ${PLUGIN_DIR} has no .claude-plugin/plugin.json (a plugin root) or .claude-plugin/marketplace.json (a folder of plugins), so Claude Code would load nothing from it (${docs})`)
  if (!hasPlugin) out(`stage2: note: ${PLUGIN_DIR} has a marketplace.json but no plugin.json; Claude Code loads its plugin subfolders, not the marketplace (needs v2.1.281+)`)
}

if (!DRY && !process.env.ANTHROPIC_API_KEY) die('stage2: ANTHROPIC_API_KEY not set')

const HOME = join(WORK, 'home')
const OUT = join(WORK, 'results.jsonl')
const LOGS = join(WORK, 'logs')
mkdirSync(HOME, { recursive: true }); mkdirSync(LOGS, { recursive: true })
// --instructions <file>: try other instruction wording on the stand-in arms.
const INSTR = val('--instructions', '') ? resolve(val('--instructions', '')) : join(ROOT, 'scripts/routing/instructions.md')
// --two-turn: when a session ends without loading a skill, answer it once and see what it does next.
const TWO_TURN = argv.includes('--two-turn')
const FOLLOW_UP = 'Use your best judgement on anything I have not told you, and go ahead.'
const INSTR_SKILL = join(ROOT, 'scripts/routing/instructions-skill-only.md')
const SERVER = join(ROOT, 'scripts/routing/search-server.mjs')
const STANDIN = 'routing' // the stand-in connector's server name
const SLUGS = new Set(loadSkills().map((s) => s.slug))

// mcp: null (no connector) | 'standin' | 'real'
function armDir(name, skills, mcp, { instr = INSTR, noTools = false } = {}) {
  const dir = join(WORK, 'arms', name)
  if (!existsSync(join(dir, '.ready'))) {
    rmSync(dir, { recursive: true, force: true })
    mkdirSync(join(dir, '.claude', 'skills'), { recursive: true })
    for (const s of skills) cpSync(join(ROOT, 'skills', s), join(dir, '.claude', 'skills', s), { recursive: true })
    writeFileSync(join(dir, '.ready'), '')
  }
  const servers = {}
  if (mcp === 'standin') servers[STANDIN] = { type: 'stdio', command: process.execPath, args: [SERVER], env: { ...(instr ? { ROUTING_INSTRUCTIONS_FILE: instr } : {}), ...(argv.includes('--real-answer') ? { ROUTING_ANSWER: 'real' } : {}), ...(val('--extra-tools', '') ? { ROUTING_EXTRA_TOOLS: resolve(val('--extra-tools', '')) } : {}), ...(val('--replay', '') ? { ROUTING_REPLAY: resolve(val('--replay', '')) } : {}), ...(noTools ? { ROUTING_NO_TOOLS: '1' } : {}) } }
  // The token is never written here: Claude Code expands ${JINN_RIG_TOKEN} from the session's env.
  if (mcp === 'real') servers[CONNECTOR_NAME] = { type: 'http', url: CONNECTOR_URL, headers: { Authorization: `Bearer \${${TOKEN_VAR}}` } }
  const file = join(dir, 'mcp.json')
  const text = JSON.stringify({ mcpServers: servers })
  if (TOKEN && text.includes(TOKEN)) die('stage2: refusing to write an MCP config that contains the token')
  writeFileSync(file, text)
  return { dir, mcp: file, server: mcp === 'real' ? CONNECTOR_NAME : mcp === 'standin' ? STANDIN : null, real: mcp === 'real' }
}

const ALL = CATS.flatMap((p) => p.skills).sort()
const packOf = (slug) => CATS.find((p) => p.skills.includes(slug)) || CATS.find((p) => p.id === 'social-and-content')
function setup(arm, req) {
  if (arm === 'all') return armDir('all', ALL, null)
  if (arm === 'plus') return armDir('plus', ALL, 'standin')
  if (arm === 'search') return armDir('search', [], 'standin')
  // Follow-up arms: the instruction without the search, and the search without the instruction.
  if (arm === 'all-instr') return armDir('all-instr', ALL, 'standin', { instr: INSTR_SKILL, noTools: true })
  if (arm === 'plus-noinstr') return armDir('plus-noinstr', ALL, 'standin', { instr: null })
  if (arm === 'pack-instr') { const p = packOf(LABELS.get(req.id)?.best); return { ...armDir(`pack-instr-${p.id}`, p.skills, 'standin', { instr: INSTR_SKILL, noTools: true }), pack: p.id } }
  if (arm === 'pack') { const p = packOf(LABELS.get(req.id)?.best); return { ...armDir(`pack-${p.id}`, p.skills, null), pack: p.id } }
  // Real connector arms: the instructions and tools come from the connector itself.
  if (arm === 'real') return armDir('real', [], 'real')
  if (arm === 'real-installed') return armDir('real-installed', ALL, 'real')
  if (arm === 'plugin') return { ...armDir('plugin', [], 'real'), pluginDir: PLUGIN_DIR }
  // The plugin's skills with the stand-in connector: separates the plugin packaging from the real connector.
  if (arm === 'plugin-standin') return { ...armDir('plugin-standin', [], 'standin'), pluginDir: PLUGIN_DIR }
  throw new Error(`unknown arm ${arm}`)
}

function commandFor(arm, req, s, routingLog) {
  const env = { PATH: process.env.PATH, HOME, CLAUDE_CONFIG_DIR: join(HOME, '.claude'), ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY, ROUTING_LOG: routingLog }
  if (s.real) env[TOKEN_VAR] = TOKEN
  const tools = s.server ? [`mcp__${s.server}__find_skill`, `mcp__${s.server}__get_skill`] : []
  const args = ['-p', req.request, '--model', MODEL, '--output-format', 'stream-json', '--verbose',
    '--max-turns', '6', '--setting-sources', 'project', '--strict-mcp-config', '--mcp-config', s.mcp,
    ...(s.pluginDir ? ['--plugin-dir', s.pluginDir] : []),
    '--allowedTools', 'Skill', 'Read', 'Glob', 'Grep', ...tools,
    '--disallowedTools', 'Bash', 'Write', 'Edit', 'WebFetch', 'WebSearch', 'Agent', 'Task', 'NotebookEdit']
  return { args, env }
}

// ---- dry run: build every folder and config, print the commands, launch nothing ----
if (DRY) {
  const shown = new Set()
  let built = 0
  for (const arm of ARMS) for (const req of REQ.slice(0, LIMIT)) {
    const s = setup(arm, req)
    built++
    const cfg = readFileSync(s.mcp, 'utf8')
    if (s.real && !cfg.includes(`\${${TOKEN_VAR}}`)) die(`stage2: dry run: ${arm} config does not hold the \${${TOKEN_VAR}} placeholder`)
    if (TOKEN && cfg.includes(TOKEN)) die(`stage2: dry run: ${arm} config holds the token value`)
    const key = `${arm}|${s.dir}`
    if (shown.has(key)) continue
    shown.add(key)
    const { args } = commandFor(arm, req, s, join(LOGS, `${arm}-${req.id}-1.routing.jsonl`))
    out(`\n[${arm}] ${s.dir}${s.pack ? ` (group ${s.pack})` : ''}`)
    out(`  skills installed as project files: ${existsSync(join(s.dir, '.claude', 'skills')) ? readdirSync(join(s.dir, '.claude', 'skills')).length : 0}`)
    out(`  mcp config: ${cfg}`)
    out(`  claude ${args.map((a, i) => (args[i - 1] === '-p' ? '<request>' : /\s/.test(a) ? JSON.stringify(a) : a)).join(' ')}`)
  }
  out(`\nstage2 dry run: ${built} sessions' folders and configs built for ${ARMS.join(', ')} (${LIMIT} requests each); nothing launched, nothing spent.`)
  process.exit(0)
}

let spent = 0
// Every row's cost counts toward the budget; a session left unscored (broken setup) is run again.
const done = new Set()
if (existsSync(OUT)) for (const l of readFileSync(OUT, 'utf8').trim().split('\n').filter(Boolean)) {
  const r = JSON.parse(l); spent += r.cost || 0
  if (!r.unscored) done.add(`${r.arm}|${r.id}|${r.rep}`)
}

// Write a stream to disk line by line, scrubbed.
function lineWriter(file) {
  let b = ''
  return {
    push(d) { b += d; let nl; while ((nl = b.indexOf('\n')) >= 0) { appendFileSync(file, scrub(b.slice(0, nl)) + '\n'); b = b.slice(nl + 1) } },
    end() { if (b) appendFileSync(file, scrub(b)); b = '' },
  }
}

function runOne(arm, req, rep) {
  return new Promise((res) => {
    const s = setup(arm, req)
    const routingLog = join(LOGS, `${arm}-${req.id}-${rep}.routing.jsonl`)
    const streamLog = join(LOGS, `${arm}-${req.id}-${rep}.stream.jsonl`)
    rmSync(routingLog, { force: true })
    const { args, env } = commandFor(arm, req, s, routingLog)
    const r = { arm, id: req.id, rep, kind: req.kind, pack: s.pack, server: s.server, searched: false, searchHits: [], loaded: null, via: null,
      wrongTools: [], usage: { in: 0, out: 0, cw: 0, cr: 0 }, end: null }
    const state = { seenMsg: new Set(), findIds: new Set(), turn: 1 }
    const ctx = { server: s.server, plugin: !!s.pluginDir, pluginPaths: s.pluginDir ? [s.pluginDir, realpathSync(s.pluginDir)] : [], slugs: SLUGS }
    const outLog = lineWriter(streamLog), errLog = lineWriter(streamLog + '.err')
    const turn = (turnArgs, done) => {
      const child = spawn('claude', turnArgs, { cwd: s.dir, env, stdio: ['ignore', 'pipe', 'pipe'] })
      let buf = ''
      const timer = setTimeout(() => { r.end = 'timeout'; child.kill('SIGTERM') }, 180000)
      child.stdout.on('data', (d) => {
        outLog.push(d)
        buf += d
        let nl
        while ((nl = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, nl); buf = buf.slice(nl + 1)
          let ev; try { ev = JSON.parse(line) } catch { continue }
          if (readEvent(r, ev, ctx, state) === 'stop') child.kill('SIGTERM')
        }
      })
      child.stderr.on('data', (d) => errLog.push(d))
      child.on('close', () => { clearTimeout(timer); done() })
    }
    turn(args, () => {
      // Second turn: the session ended on a question without loading a skill, so answer it once and watch for a load.
      if (TWO_TURN && !r.loaded && !r.unscored && r.end === 'success' && r.sessionId && r.asked) {
        r.turn1 = { named: r.named || [], asked: !!r.asked, words: r.replyWords || 0, cost: r.reportedCost || 0 }
        state.turn = 2; r.end = null
        const a2 = [...args]; a2[a2.indexOf('-p') + 1] = FOLLOW_UP
        turn([...a2, '--resume', r.sessionId], () => { r.turns = 2; if (typeof r.reportedCost === 'number') r.reportedCost += r.turn1.cost; finish() })
      } else finish()
    })
    function finish() {
      outLog.end(); errLog.end()
      if (existsSync(routingLog)) {
        const calls = readFileSync(routingLog, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
        const f = calls.find((c) => c.tool === 'find_skill')
        if (f) { r.searched = true; r.searchHits = f.hits; r.searchQuery = f.request; if (f.error) r.searchError = f.error }
        r.searchCost = calls.reduce((a, c) => a + (c.cost || 0), 0)
      }
      const L = LABELS.get(req.id)
      r.best = L?.best ?? null; r.ok = L?.ok ?? []; r.agreed = L?.agreed ?? null
      r.scored = !r.unscored && r.best !== 'AMBIG'
      r.right = r.best === 'none' ? r.loaded === null : r.loaded === r.best
      r.acceptable = r.best === 'none' ? r.loaded === null : (r.loaded === r.best || r.ok.includes(r.loaded))
      r.falseFire = r.best === 'none' && r.loaded !== null
      // Stream usage undercounts output; prefer the session's own reported total when it finished.
      // Sessions stopped at the skill load have produced almost no output, so the computed figure holds there.
      r.cost = r.reportedCost ?? (r.usage.in * PRICE.in + r.usage.out * PRICE.out + r.usage.cw * PRICE.cw + r.usage.cr * PRICE.cr) / 1e6
      r.cost += r.searchCost || 0
      spent += r.cost
      appendFileSync(OUT, scrub(JSON.stringify(r)) + '\n')
      res(r)
    }
  })
}

const jobs = []
// Interleave by arm block so each arm's sessions run back to back (warm cache).
for (let rep = 1; rep <= REP; rep++) for (const arm of ARMS) for (const req of REQ.slice(0, LIMIT)) {
  if (!done.has(`${arm}|${req.id}|${rep}`)) jobs.push([arm, req, rep])
}
out(`stage2: ${jobs.length} sessions to run, $${spent.toFixed(2)} already spent, budget $${BUDGET}`)
let i = 0, n = 0, setupFails = 0
async function worker() {
  while (i < jobs.length) {
    if (spent >= BUDGET) { out(`stage2: budget $${BUDGET} reached at $${spent.toFixed(2)}, stopping`); return }
    const [arm, req, rep] = jobs[i++]
    const r = await runOne(arm, req, rep)
    n++
    if (n % 10 === 0) out(`stage2: ${n}/${jobs.length} done, $${spent.toFixed(2)} spent`)
    if (r.end === 'timeout') out(`stage2: timeout ${arm} ${req.id}`)
    if (r.unscored) {
      out(`stage2: ${arm} ${req.id} left unscored: ${r.unscored}`)
      // Three broken setups in a row means the connector or plugin is down: stop spending.
      if (++setupFails >= 3) { out('stage2: three sessions in a row could not reach their setup; stopping. Check the connector URL, the token and the plugin folder.'); i = jobs.length }
    } else setupFails = 0
  }
}
await Promise.all(Array.from({ length: CONC }, worker))
out(`stage2: finished ${n} sessions, total $${spent.toFixed(2)}`)
