#!/usr/bin/env node
// score.mjs — score stage 2 results per setup.
//   node scripts/routing/score.mjs <results.jsonl> [--labels <labels.jsonl>]
//
// By default each row is scored with the label stored in it when it ran. With --labels, every row
// is re-scored from the skill it loaded against the labels file given (use this after a relabel).
import { readFileSync } from 'node:fs'

const argv = process.argv.slice(2)
const val = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d }
const file = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--labels' && argv[i - 1] !== '--intent')
if (!file) { console.error('usage: score.mjs <results.jsonl> [--labels <labels.jsonl>]'); process.exit(2) }
const labelsFile = val('--labels')
const LABELS = labelsFile
  ? new Map(readFileSync(labelsFile, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).map((l) => [l.id, l]))
  : null

// Same rules as stage2.mjs uses when it writes a row.
function rescore(r) {
  const L = LABELS.get(r.id)
  const best = L?.best ?? null, ok = L?.ok ?? []
  return {
    ...r, best, ok, agreed: L?.agreed ?? null,
    scored: r.scored === false && r.unscored ? false : best !== 'AMBIG',
    right: best === 'none' ? r.loaded === null : r.loaded === best,
    acceptable: best === 'none' ? r.loaded === null : (r.loaded === best || ok.includes(r.loaded)),
    falseFire: best === 'none' && r.loaded !== null,
  }
}

const all = readFileSync(file, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).map((r) => (LABELS ? rescore(r) : r))
// A session left unscored for a broken setup and later run again keeps only the later row.
const key = (r) => `${r.arm}|${r.id}|${r.rep}`
const retried = new Set(all.filter((r) => !r.unscored).map(key))
const unscored = all.filter((r) => r.scored === false && r.unscored && !retried.has(key(r)))
const rows = all.filter((r) => r.scored !== false)
const arms = [...new Set(rows.map((r) => r.arm))]
const pct = (a, b) => (b ? `${((100 * a) / b).toFixed(1)}%` : '-')
const stats = {}
if (LABELS) console.log(`Re-scored against ${labelsFile}\n`)
console.log('| Setup | Right skill (strict) | Acceptable skill | Agreed-label subset | Searched (skill fits) | Wrong fires (no skill fits) | Sessions | Cost |')
console.log('|---|---|---|---|---|---|---|---|')
for (const arm of arms) {
  const R = rows.filter((r) => r.arm === arm)
  const fit = R.filter((r) => r.best !== 'none')
  const none = R.filter((r) => r.best === 'none')
  const agreed = R.filter((r) => r.agreed)
  const s = {
    right: R.filter((r) => r.right).length, acc: R.filter((r) => r.acceptable).length, n: R.length,
    agreedRight: agreed.filter((r) => r.right).length, agreedN: agreed.length,
    searched: fit.filter((r) => r.searched).length, fitN: fit.length,
    ff: none.filter((r) => r.falseFire).length, noneN: none.length,
    cost: R.reduce((a, r) => a + (r.cost || 0), 0), timeouts: R.filter((r) => r.end === 'timeout').length,
    wrongTools: R.reduce((a, r) => a + (r.wrongTools?.length || 0), 0),
  }
  stats[arm] = s
  console.log(`| ${arm} | ${s.right}/${s.n} (${pct(s.right, s.n)}) | ${s.acc}/${s.n} (${pct(s.acc, s.n)}) | ${s.agreedRight}/${s.agreedN} (${pct(s.agreedRight, s.agreedN)}) | ${s.searched}/${s.fitN} (${pct(s.searched, s.fitN)}) | ${s.ff}/${s.noneN} | ${s.n}${s.timeouts ? ` (${s.timeouts} timeouts)` : ''} | $${s.cost.toFixed(2)} |`)
}
const total = rows.reduce((a, r) => a + (r.cost || 0), 0)
console.log(`\nTotal cost $${total.toFixed(2)}`)
if (unscored.length) {
  const by = {}
  for (const r of unscored) by[`${r.arm}: ${r.unscored}`] = (by[`${r.arm}: ${r.unscored}`] || 0) + 1
  console.log(`\nLeft out of the table (the session never had a working setup, so it says nothing about routing):`)
  for (const [k, n] of Object.entries(by)) console.log(`  ${k} × ${n}`)
  console.log(`  cost of those sessions $${unscored.reduce((a, r) => a + (r.cost || 0), 0).toFixed(2)}, not in the total above`)
}
const withTools = arms.filter((a) => rows.some((r) => r.arm === a && Array.isArray(r.wrongTools)))
if (withTools.length) console.log(`\nOther connector tools called (wrong-tool calls): ${withTools.map((a) => `${a} ${stats[a].wrongTools}`).join(' · ')}`)

if (stats.all && stats.plus) {
  const gain = (100 * stats.plus.acc) / stats.plus.n - (100 * stats.all.acc) / stats.all.n
  const gainStrict = (100 * stats.plus.right) / stats.plus.n - (100 * stats.all.right) / stats.all.n
  const callRate = stats.plus.searched / stats.plus.fitN
  console.log('\nPass bar (set before running): plus beats all by 10+ points · search called on 90%+ where a skill fits · wrong fires no worse than all')
  console.log(`  gain (acceptable): ${gain.toFixed(1)} points ${gain >= 10 ? 'PASS' : 'FAIL'} · gain (strict): ${gainStrict.toFixed(1)} points`)
  console.log(`  search call rate: ${(100 * callRate).toFixed(1)}% ${callRate >= 0.9 ? 'PASS' : 'FAIL'}`)
  console.log(`  wrong fires: plus ${stats.plus.ff} vs all ${stats.all.ff} ${stats.plus.ff <= stats.all.ff ? 'PASS' : 'FAIL'}`)
  if (stats.pack) console.log(`  pack vs plus (acceptable): ${pct(stats.pack.acc, stats.pack.n)} vs ${pct(stats.plus.acc, stats.plus.n)}`)
}

// The real-connector acceptance bar (connector routing plan, after-merge run): plugin arm at 85%
// acceptable or better and within 5 points of the same-time stand-in instruction arm (plus);
// connector alone at 80% or better; under five wrong-tool calls in each real arm.
const real = ['plugin', 'real', 'real-installed'].filter((a) => stats[a])
if (real.length) {
  const accPct = (a) => (100 * stats[a].acc) / stats[a].n
  console.log('\nReal-connector bar: plugin 85%+ acceptable and within 5 points of plus · real 80%+ · under 5 wrong-tool calls per real arm')
  if (stats.plugin) {
    const p = accPct('plugin')
    const vs = stats.plus ? ` · vs plus ${(p - accPct('plus')).toFixed(1)} points ${accPct('plus') - p <= 5 ? 'PASS' : 'FAIL'}` : ' · no same-time plus arm in this file, cannot compare'
    console.log(`  plugin: ${p.toFixed(1)}% ${p >= 85 ? 'PASS' : 'FAIL'}${vs}`)
  }
  if (stats.real) console.log(`  real: ${accPct('real').toFixed(1)}% ${accPct('real') >= 80 ? 'PASS' : 'FAIL'}`)
  if (stats['real-installed']) console.log(`  real-installed: ${accPct('real-installed').toFixed(1)}% (no bar set; compare with plus)`)
  for (const a of real) console.log(`  wrong-tool calls, ${a}: ${stats[a].wrongTools} ${stats[a].wrongTools < 5 ? 'PASS' : 'FAIL'}`)
}

// ---- By what the person wanted (needs --intent <labels-intent.jsonl>) ----
// work: a piece of work, enough to start. question: a quick answer. vague: needs a question back.
// "Handled well" = an acceptable skill loaded by the second turn, or, on a quick question, a direct
// answer that names an acceptable skill; on a request no skill fits, nothing loaded.
const intentFile = val('--intent')
if (intentFile) {
  const INTENT = new Map(readFileSync(intentFile, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).map((l) => [l.id, l.intent]))
  const okSet = (r) => new Set([r.best, ...(r.ok || [])])
  const named = (r) => [...(r.turn1?.named || []), ...(r.named || [])].some((n) => okSet(r).has(n))
  const handled = (r) => r.best === 'none' ? r.loaded === null
    : r.acceptable || (INTENT.get(r.id) === 'question' && !r.loaded && named(r))
  console.log('\n| Setup | Loaded acceptable, turn 1 | Loaded acceptable, by turn 2 | Handled well | work | question | vague | no skill fits |')
  console.log('|---|---|---|---|---|---|---|---|')
  for (const arm of arms) {
    const R = rows.filter((r) => r.arm === arm)
    const t1 = R.filter((r) => r.acceptable && (r.best === 'none' || (r.loadTurn || 1) === 1)).length
    const by = (k) => { const X = R.filter((r) => (r.best === 'none' ? 'none' : INTENT.get(r.id)) === k); return `${X.filter(handled).length}/${X.length}` }
    const h = R.filter(handled).length, a = R.filter((r) => r.acceptable).length
    console.log(`| ${arm} | ${t1}/${R.length} (${pct(t1, R.length)}) | ${a}/${R.length} (${pct(a, R.length)}) | ${h}/${R.length} (${pct(h, R.length)}) | ${by('work')} | ${by('question')} | ${by('vague')} | ${by('none')} |`)
  }
}
