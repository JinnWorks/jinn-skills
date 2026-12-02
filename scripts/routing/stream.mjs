// stream.mjs — read one Claude Code session's stream-json events into a stage 2 result row.
// Pure: no I/O, so it can be checked against canned events. Test rig only.

// A skill name as loaded: "/social-posts", "jinn:social-posts" and "social-posts" are one skill.
export const skillSlug = (name) => String(name).replace(/^\//, '').replace(/^.*:/, '').trim()

// Connector tools by shape, whatever the server is called: mcp__<server>__<tool>
// (a plugin's own server shows as mcp__plugin_<plugin>_<server>__<tool>).
export const connectorTool = (name) => { const m = /^mcp__(.+)__([^_].*)$/.exec(name || ''); return m ? { server: m[1], tool: m[2] } : null }

// Catalog skills a piece of text names (whole-name matches only).
export function namedSkills(text, slugs) {
  const found = []
  for (const m of String(text).matchAll(/[a-z0-9]+(?:-[a-z0-9]+)+/g)) if (slugs?.has(m[0])) found.push(m[0])
  return found
}

const FAILED = new Set(['failed', 'needs-auth', 'disabled'])

const resultText = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.filter((x) => x.type === 'text').map((x) => x.text).join('\n') : '')

// The search's answer: the real connector returns JSON with `matches`; the stand-in a numbered list.
export function hitsFrom(text) {
  try {
    const j = JSON.parse(text)
    const m = j.matches || j.results || j.skills || []
    if (Array.isArray(m)) return m.map((x) => skillSlug(typeof x === 'string' ? x : x.name || x.slug || '')).filter(Boolean)
  } catch { /* not JSON */ }
  return [...text.matchAll(/^\s*\d+\.\s+([a-z0-9:-]+):/gm)].map((m) => skillSlug(m[1]))
}

// ctx: { server: the arm's connector name or null, plugin: bool, slugs: Set of catalog skills }
// state: one { seenMsg: new Set(), findIds: new Set() } per session, kept by the caller.
// Returns 'stop' when the session should be ended (a skill loaded, or the setup is broken).
export function readEvent(r, ev, ctx, state) {
  if (ev.type === 'system' && ev.subtype === 'init') {
    if (ev.session_id) r.sessionId = ev.session_id
    // Is the setup what the arm claims? A dead connector or a missing plugin is not a routing miss.
    if (ctx.server) {
      const st = (ev.mcp_servers || []).find((m) => m.name === ctx.server)?.status
      r.connector = st || 'absent'
      const own = (ev.tools || []).filter((t) => t.startsWith(`mcp__${ctx.server}__`))
      // Unscore only on a definite failure. Other states (such as pending: a server with a cached
      // tool list connects on first use) are recorded and the session is still scored.
      if (FAILED.has(st)) r.unscored = `connector ${st}`
      else if (!st && Array.isArray(ev.mcp_servers)) r.unscored = 'connector absent'
      // Judge the tool list only when connected and the init event lists this server's tools at all
      // (deferred tools may not be listed); the stand-in's no-tools arms list none by design.
      else if (st === 'connected' && own.length && !own.includes(`mcp__${ctx.server}__find_skill`)) r.unscored = 'find_skill not offered'
    }
    if (ctx.plugin) {
      // Two signals: namespaced catalog skills in the skills list, or the plugin folder in the
      // plugins list. Unscore only when the init event carries both lists and neither shows it.
      const skills = Array.isArray(ev.skills) ? ev.skills : null
      const plugins = Array.isArray(ev.plugins) ? ev.plugins : null
      r.pluginSkills = skills ? skills.filter((n) => String(n).includes(':') && ctx.slugs.has(skillSlug(n))).length : null
      r.pluginListed = plugins ? plugins.some((p) => (ctx.pluginPaths || []).includes(p?.path)) : null
      if (r.pluginSkills === 0 && r.pluginListed === false && !r.unscored) r.unscored = 'plugin skills not loaded'
    }
    if (r.unscored) { r.end = 'setup'; return 'stop' }
  }
  if (ev.type === 'assistant' && ev.message) {
    const m = ev.message
    if (m.id && !state.seenMsg.has(m.id) && m.usage) {
      state.seenMsg.add(m.id)
      r.usage.in += m.usage.input_tokens || 0; r.usage.out += m.usage.output_tokens || 0
      r.usage.cw += m.usage.cache_creation_input_tokens || 0; r.usage.cr += m.usage.cache_read_input_tokens || 0
    }
    for (const c of m.content || []) {
      if (c.type === 'text' && c.text) {
        // What the reply said: the catalog skills it named, and whether it ended on a question.
        r.named = [...new Set([...(r.named || []), ...namedSkills(c.text, ctx.slugs)])]
        r.asked = /\?\s*$/.test(c.text.trim()) || /\?\s*\n/.test(c.text)
        r.replyWords = (r.replyWords || 0) + c.text.trim().split(/\s+/).length
      }
      if (c.type !== 'tool_use') continue
      const ct = connectorTool(c.name)
      if (ct?.tool === 'find_skill') { r.searched = true; state.findIds.add(c.id); if (r.searchQuery === undefined) r.searchQuery = c.input?.request }
      else if (ct && ct.tool !== 'get_skill') r.wrongTools.push(c.name)
      const name = c.name === 'Skill' ? (c.input?.skill || c.input?.command || c.input?.name)
        : ct?.tool === 'get_skill' ? c.input?.name
        : c.name === 'Read' && /SKILL\.md$/.test(c.input?.file_path || '') ? c.input.file_path.split('/').slice(-2)[0] : null
      if (name && !r.loaded) {
        r.loaded = skillSlug(name); r.via = c.name; r.loadTurn = state.turn || 1
        r.end = 'loaded'; return 'stop'
      }
    }
  }
  // The search's answer, read from the stream (the real connector keeps no local log).
  if (ev.type === 'user' && ev.message) {
    for (const c of ev.message.content || []) {
      if (c.type !== 'tool_result' || !state.findIds.has(c.tool_use_id) || r.searchHits.length) continue
      const text = resultText(c.content)
      if (c.is_error) r.searchError = text.slice(0, 200)
      else r.searchHits = hitsFrom(text)
    }
  }
  if (ev.type === 'result') { r.end = r.end || ev.subtype || 'result'; if (typeof ev.total_cost_usd === 'number') r.reportedCost = ev.total_cost_usd }
}
