#!/usr/bin/env node
/**
 * categories.mjs — check categories.json against skills/ and keep the README's category block current.
 *
 *   node scripts/categories.mjs           check only (exit 1 on any problem)
 *   node scripts/categories.mjs --write   check, then rewrite the README block between the category markers
 *
 * Categories group the catalog by job. They are not install bundles: every skill is installed, and
 * the agent is told to use the matching skill for marketing work (routing test 2026-12-01).
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const START = '<!-- categories:start -->'
const END = '<!-- categories:end -->'

const { categories: packs } = JSON.parse(readFileSync(join(ROOT, 'categories.json'), 'utf8'))
const onDisk = readdirSync(join(ROOT, 'skills')).filter((s) => existsSync(join(ROOT, 'skills', s, 'SKILL.md'))).sort()
const errors = []
const seen = new Map()

for (const p of packs) {
  for (const s of p.skills) {
    if (!onDisk.includes(s)) errors.push(`category ${p.id}: ${s} has no skills/${s}/SKILL.md`)
    if (seen.has(s)) errors.push(`${s} is in both ${seen.get(s)} and ${p.id}`)
    seen.set(s, p.id)
  }
}
for (const s of onDisk) if (!seen.has(s)) errors.push(`${s} is in no category`)

if (errors.length) {
  console.error(`categories: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`)
  process.exit(1)
}

const block = [
  START,
  '## Skill categories',
  '',
  `All ${onDisk.length} skills install together; these categories only group them by job.`,
  '',
  '| Category | For | Skills |',
  '|----------|-----|--------|',
  ...packs.map((p) => `| **${p.title}** | ${p.job} | ${p.skills.map((s) => `\`${s}\``).join(', ')} |`),
  END,
].join('\n')

if (process.argv.includes('--write')) {
  const path = join(ROOT, 'README.md')
  const readme = readFileSync(path, 'utf8')
  const a = readme.indexOf(START)
  const b = readme.indexOf(END)
  if (a === -1 || b === -1) {
    console.error(`categories: README has no ${START} … ${END} markers`)
    process.exit(1)
  }
  writeFileSync(path, readme.slice(0, a) + block + readme.slice(b + END.length))
  console.log('categories: README block written')
}
console.log(`categories: ${packs.length} categories, ${onDisk.length} skills, each in exactly one`)
