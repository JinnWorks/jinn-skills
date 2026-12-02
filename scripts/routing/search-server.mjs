#!/usr/bin/env node
// search-server.mjs — stand-in "find the skill" connector for the routing test. Stdio MCP server.
// Tools: find_skill(request) -> top 5 skills (name + description); get_skill(name) -> full SKILL.md.
// Every call is appended to $ROUTING_LOG (JSON lines) so the runner can score it.
// Test rig only; the real Jinn connector is not touched.
import { appendFileSync, readFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { loadSkills, buildIndex, search } from './catalog.mjs'
import { haikuSearch } from './haiku-search.mjs'

const MODE = process.env.ROUTING_SEARCH || 'haiku' // haiku | bm25

const skills = loadSkills()
const bySlug = new Map(skills.map((s) => [s.slug, s]))
const index = buildIndex(skills)
const LOG = process.env.ROUTING_LOG
const INSTRUCTIONS = process.env.ROUTING_INSTRUCTIONS_FILE
  ? readFileSync(process.env.ROUTING_INSTRUCTIONS_FILE, 'utf8')
  : ''

const log = (o) => { if (LOG) appendFileSync(LOG, JSON.stringify({ t: Date.now(), ...o }) + '\n') }
const send = (o) => process.stdout.write(JSON.stringify(o) + '\n')

const TOOLS = [
  {
    name: 'find_skill',
    // The text the real connector ships (connector routing plan, KTD1a).
    description:
      "Search the Jinn skill library for the best method for the person's request. Pass their request in their own words. Returns the top matches with what each does.",
    inputSchema: {
      type: 'object',
      properties: { request: { type: 'string', description: "The person's request, in their words" } },
      required: ['request'],
    },
  },
  {
    name: 'get_skill',
    description: 'Returns the full text of one Jinn skill by name, as published in the Jinn skill library.',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string', description: 'Skill name from find_skill' } },
      required: ['name'],
    },
  },
]

createInterface({ input: process.stdin }).on('line', async (line) => {
  let msg
  try { msg = JSON.parse(line) } catch { return }
  const { id, method, params } = msg
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0', id,
      result: {
        protocolVersion: params?.protocolVersion || '2025-06-18',
        capabilities: { tools: {} },
        serverInfo: { name: 'jinn-routing-test', version: '0.0.1' },
        ...(INSTRUCTIONS ? { instructions: INSTRUCTIONS } : {}),
      },
    })
  }
  if (id === undefined) return // notifications
  if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: process.env.ROUTING_NO_TOOLS ? [] : TOOLS } })
  if (method === 'tools/call') {
    const { name, arguments: args = {} } = params || {}
    if (name === 'find_skill') {
      const q = String(args.request ?? Object.values(args).find((v) => typeof v === 'string') ?? '')
      if (!q.trim()) {
        log({ tool: 'find_skill', request: '', args, hits: [], empty: true })
        return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: 'Pass the person\'s request as the "request" argument.' }], isError: true } })
      }
      let hits = [], cost = 0, error
      try {
        if (MODE === 'haiku') { const h = await haikuSearch(q, 5); hits = h.hits; cost = h.cost }
        else hits = search(index, q, 5).map((h) => h.slug)
      } catch (e) { error = String(e.message || e) }
      log({ tool: 'find_skill', request: q, args, hits, cost, error })
      const text = hits.length
        ? hits.map((h, i) => `${i + 1}. ${h}: ${bySlug.get(h).description}`).join('\n') +
          '\n\nLoad the best fit with get_skill (or the Skill tool if it is installed). If none fits, carry on without one.'
        : 'No skill matches this request. Carry on without one.'
      return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } })
    }
    if (name === 'get_skill') {
      const s = bySlug.get(String(args.name || '').replace(/^.*:/, '').trim())
      log({ tool: 'get_skill', name: args.name, found: !!s })
      return send({
        jsonrpc: '2.0', id,
        result: s
          ? { content: [{ type: 'text', text: s.src }] }
          : { content: [{ type: 'text', text: `No skill named ${args.name}.` }], isError: true },
      })
    }
    return send({ jsonrpc: '2.0', id, error: { code: -32601, message: `unknown tool ${name}` } })
  }
  send({ jsonrpc: '2.0', id, error: { code: -32601, message: `unknown method ${method}` } })
})
