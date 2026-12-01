#!/usr/bin/env node
// stage1.mjs — search alone, no model: is a right skill in the top k for each request?
//   node scripts/routing/stage1.mjs --requests <jsonl> --labels <jsonl> [--k 5]
// Upper bound for the search arm (in real use the model writes the query). Test rig only.
import { readFileSync } from 'node:fs'
import { loadSkills, buildIndex, search } from './catalog.mjs'
import { haikuSearch } from './haiku-search.mjs'

const argv = process.argv.slice(2)
const val = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const K = Number(val('--k', '5'))
const REQ = readFileSync(val('--requests'), 'utf8').trim().split('\n').map(JSON.parse)
const LAB = new Map(readFileSync(val('--labels'), 'utf8').trim().split('\n').map(JSON.parse).map((l) => [l.id, l]))
const MODE = val('--mode', 'bm25') // bm25 | bm25-desc | haiku
const index = buildIndex(loadSkills(), { body: MODE === 'bm25' })
let spent = 0

let n = 0, best1 = 0, bestK = 0, anyK = 0
const misses = []
for (const r of REQ) {
  const L = LAB.get(r.id)
  if (!L || L.best === 'none' || L.best === 'AMBIG') continue
  n++
  let hits
  if (MODE === 'haiku') { const h = await haikuSearch(r.request, K); hits = h.hits; spent += h.cost }
  else hits = search(index, r.request, K).map((h) => h.slug)
  const okSet = new Set([L.best, ...L.ok])
  if (hits[0] === L.best) best1++
  if (hits.includes(L.best)) bestK++
  if (hits.some((h) => okSet.has(h))) anyK++
  else misses.push(`${r.id} want ${L.best} got ${hits.slice(0, 3).join(', ')} :: ${r.request.slice(0, 70)}`)
}
const pct = (x) => `${x}/${n} (${((100 * x) / n).toFixed(1)}%)`
console.log(`stage1 ${MODE} k=${K}${MODE === 'haiku' ? ` ($${spent.toFixed(3)})` : ''}: best at #1 ${pct(best1)} · best in top ${K} ${pct(bestK)} · any acceptable in top ${K} ${pct(anyK)}`)
if (argv.includes('--misses')) console.log(misses.join('\n'))
