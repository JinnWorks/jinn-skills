#!/usr/bin/env node
/**
 * packs.mjs — check packs.json against skills/ and keep the README's pack block current.
 *
 *   node scripts/packs.mjs           check only (exit 1 on any problem)
 *   node scripts/packs.mjs --write   check, then rewrite the README block between the pack markers
 *
 * Why packs: an agent lists skill descriptions only up to a fixed budget (Claude Code: about
 * 1% of the context window, measured at 9.9k tokens). Past it, skills show as names only, so
 * installing all of them hides most descriptions. A pack of 15 or fewer fits with room.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const MAX = 15
const REPO = 'JinnWorks/jinn-skills'
const START = '<!-- packs:start -->'
const END = '<!-- packs:end -->'

const { packs } = JSON.parse(readFileSync(join(ROOT, 'packs.json'), 'utf8'))
const onDisk = readdirSync(join(ROOT, 'skills')).filter((s) => existsSync(join(ROOT, 'skills', s, 'SKILL.md'))).sort()
const errors = []
const seen = new Map()

for (const p of packs) {
  if (p.skills.length > MAX) errors.push(`pack ${p.id}: ${p.skills.length} skills, over ${MAX}`)
  for (const s of p.skills) {
    if (!onDisk.includes(s)) errors.push(`pack ${p.id}: ${s} has no skills/${s}/SKILL.md`)
    if (seen.has(s)) errors.push(`${s} is in both ${seen.get(s)} and ${p.id}`)
    seen.set(s, p.id)
  }
}
for (const s of onDisk) if (!seen.has(s)) errors.push(`${s} is in no pack`)

if (errors.length) {
  console.error(`packs: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`)
  process.exit(1)
}

const block = [
  START,
  '## Install packs',
  '',
  `Agents list skill descriptions only up to a fixed budget. In Claude Code that is about 1% of the context window; with all ${onDisk.length} skills installed, most show as a name only and are rarely picked. Install the one or two packs for the work you do, and every skill in them keeps its description. A skill's "Compounds with" list can name a skill from another pack; install that pack too when you want it.`,
  '',
  '| Pack | For | Skills | Install |',
  '|------|-----|--------|---------|',
  ...packs.map((p) => `| **${p.title}** | ${p.job} | ${p.skills.length} | [below](#pack-${p.id}) |`),
  '',
  ...packs.flatMap((p) => [
    `<a id="pack-${p.id}"></a>`,
    `**${p.title}** — ${p.skills.map((s) => `\`${s}\``).join(', ')}`,
    '',
    '```bash',
    `npx skills add ${REPO} --skill ${p.skills.join(' ')}`,
    '```',
    '',
  ]),
  END,
].join('\n')

if (process.argv.includes('--write')) {
  const path = join(ROOT, 'README.md')
  const readme = readFileSync(path, 'utf8')
  const a = readme.indexOf(START)
  const b = readme.indexOf(END)
  if (a === -1 || b === -1) {
    console.error(`packs: README has no ${START} … ${END} markers`)
    process.exit(1)
  }
  writeFileSync(path, readme.slice(0, a) + block + readme.slice(b + END.length))
  console.log('packs: README block written')
}
console.log(`packs: ${packs.length} packs, ${onDisk.length} skills, each in exactly one pack, largest ${Math.max(...packs.map((p) => p.skills.length))}`)
