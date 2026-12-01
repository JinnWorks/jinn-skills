#!/usr/bin/env node
// score.mjs — score stage 2 results per setup against the pass bar set before running.
//   node scripts/routing/score.mjs <results.jsonl>
import { readFileSync } from 'node:fs'

const rows = readFileSync(process.argv[2], 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse).filter((r) => r.scored !== false)
const arms = [...new Set(rows.map((r) => r.arm))]
const pct = (a, b) => (b ? `${((100 * a) / b).toFixed(1)}%` : '-')
const stats = {}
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
  }
  stats[arm] = s
  console.log(`| ${arm} | ${s.right}/${s.n} (${pct(s.right, s.n)}) | ${s.acc}/${s.n} (${pct(s.acc, s.n)}) | ${s.agreedRight}/${s.agreedN} (${pct(s.agreedRight, s.agreedN)}) | ${arm === 'plus' || arm === 'search' ? `${s.searched}/${s.fitN} (${pct(s.searched, s.fitN)})` : '-'} | ${s.ff}/${s.noneN} | ${s.n}${s.timeouts ? ` (${s.timeouts} timeouts)` : ''} | $${s.cost.toFixed(2)} |`)
}
const total = rows.reduce((a, r) => a + (r.cost || 0), 0)
console.log(`\nTotal cost $${total.toFixed(2)}`)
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
