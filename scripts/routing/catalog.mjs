// catalog.mjs — load skills/*/SKILL.md and search them with BM25 over the full text.
// Test rig only (routing test 2026-12-01). Not product code.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) return { fm: {}, body: src }
  const fm = {}
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z_-]+):\s*(.*)$/)
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"')
  }
  return { fm, body: m[2] }
}

export function loadSkills(root = ROOT) {
  const dir = join(root, 'skills')
  return readdirSync(dir)
    .filter((s) => existsSync(join(dir, s, 'SKILL.md')))
    .sort()
    .map((slug) => {
      const src = readFileSync(join(dir, slug, 'SKILL.md'), 'utf8')
      const { fm, body } = frontmatter(src)
      return { slug, description: fm.description || '', body, src }
    })
}

const STOP = new Set('a an and are as at be but by for from has have i if in into is it its me my of on or our so that the their them then there these they this to us was we what when which who will with you your can do does how not no just get make want need help'.split(' '))
export const tokenize = (t) =>
  t.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/).filter((w) => w.length > 1 && !STOP.has(w))

// Field weights: name x3, description x2, body x1 (repeat tokens).
export function buildIndex(skills, { body = true } = {}) {
  const docs = skills.map((s) => {
    const toks = [
      ...Array(3).fill(tokenize(s.slug.replace(/-/g, ' '))).flat(),
      ...Array(2).fill(tokenize(s.description)).flat(),
      ...(body ? tokenize(s.body) : []),
    ]
    const tf = new Map()
    for (const w of toks) tf.set(w, (tf.get(w) || 0) + 1)
    return { slug: s.slug, len: toks.length, tf }
  })
  const df = new Map()
  for (const d of docs) for (const w of d.tf.keys()) df.set(w, (df.get(w) || 0) + 1)
  const avg = docs.reduce((a, d) => a + d.len, 0) / docs.length
  return { docs, df, avg, N: docs.length }
}

export function search(index, query, k = 5) {
  const q = [...new Set(tokenize(query))]
  const k1 = 1.2, b = 0.75
  const scored = index.docs.map((d) => {
    let s = 0
    for (const w of q) {
      const f = d.tf.get(w)
      if (!f) continue
      const n = index.df.get(w)
      const idf = Math.log(1 + (index.N - n + 0.5) / (n + 0.5))
      s += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / index.avg)))
    }
    return { slug: d.slug, score: s }
  })
  return scored.filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, k)
}
