// haiku-search.mjs — model search: Haiku 5.5 reads every skill's name and description and names the
// top k for a request, or none. Stand-in for a connector-side search. Raw HTTP so the rig has no
// dependencies; test rig only. Needs ANTHROPIC_API_KEY (test-credit key).
import { loadSkills } from './catalog.mjs'

const skills = loadSkills()
const slugs = new Set(skills.map((s) => s.slug))
const CATALOG = skills.map((s) => `- ${s.slug}: ${s.description}`).join('\n')
const SYSTEM = `You route a small brand's request to the best skills in this library. Library:\n${CATALOG}\n\nReply with only a JSON array of up to K skill names, best first, chosen for what the person will receive. Reply [] if the request is not marketing work or no skill fits.`
export const PRICE = { in: 0.1, out: 0.5, cw: 0.125, cr: 0.01 }

export async function haikuSearch(request, k = 5) {
  const body = {
    model: 'claude-haiku-5-5', max_tokens: 2000,
    system: [{ type: 'text', text: SYSTEM.replace('up to K', `up to ${k}`), cache_control: { type: 'ephemeral' } }],
    messages: [{ role: 'user', content: request }],
  }
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 2000 * (attempt + 1))); continue }
    const j = await res.json()
    if (!res.ok) throw new Error(`haiku ${res.status}: ${j?.error?.message}`)
    const text = (j.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('')
    const m = text.match(/\[[\s\S]*?\]/)
    let hits = []
    try { hits = m ? JSON.parse(m[0]) : [] } catch { hits = [] }
    const u = j.usage || {}
    const cost = ((u.input_tokens || 0) * PRICE.in + (u.output_tokens || 0) * PRICE.out +
      (u.cache_creation_input_tokens || 0) * PRICE.cw + (u.cache_read_input_tokens || 0) * PRICE.cr) / 1e6
    return { hits: hits.filter((h) => slugs.has(h)).slice(0, k), cost }
  }
  throw new Error('haiku: retries exhausted')
}
