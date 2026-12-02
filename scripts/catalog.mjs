#!/usr/bin/env node
/** Generate catalog.json from skill frontmatter and categories.json. */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const skillsDir = join(ROOT, 'skills')
const catalogPath = join(ROOT, 'catalog.json')
const { categories } = JSON.parse(readFileSync(join(ROOT, 'categories.json'), 'utf8'))
const folders = readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
const errors = []
const categoryBySkill = new Map()

for (const category of categories) {
  for (const slug of category.skills) {
    if (!folders.includes(slug)) errors.push(`category ${category.id}: ${slug} has no skills/${slug}/ folder`)
    if (categoryBySkill.has(slug)) errors.push(`${slug} is in both ${categoryBySkill.get(slug)} and ${category.id}`)
    categoryBySkill.set(slug, category.id)
  }
}

function frontmatter(file) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/)
  if (lines[0] !== '---') throw new Error(`${file}: missing YAML frontmatter`)
  const end = lines.indexOf('---', 1)
  if (end === -1) throw new Error(`${file}: unterminated YAML frontmatter`)
  const fields = new Map()
  let key
  for (const line of lines.slice(1, end)) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (match) {
      key = match[1]
      fields.set(key, [match[2]])
    } else if (key) {
      fields.get(key).push(line)
    }
  }
  const value = (field) => {
    const parts = fields.get(field)
    if (!parts) return ''
    const [first, ...rest] = parts
    if (/^[|>][-+]?\d?$/.test(first)) {
      const indents = rest.filter((line) => line.trim()).map((line) => line.match(/^\s*/)[0].length)
      const indent = Math.min(...indents)
      const body = rest.map((line) => line.slice(indent)).join('\n').trim()
      return first[0] === '>' ? body.split(/\n\n+/).map((part) => part.replace(/\n/g, ' ')).join('\n') : body
    }
    return [first, ...rest.map((line) => line.trim())].join(' ').trim().replace(/^["']|["']$/g, '')
  }
  return { name: value('name'), description: value('description') }
}

const skills = []
for (const slug of folders) {
  const file = join(skillsDir, slug, 'SKILL.md')
  if (!existsSync(file)) {
    errors.push(`skills/${slug}: missing SKILL.md`)
    continue
  }
  if (!categoryBySkill.has(slug)) errors.push(`${slug} is in no category`)
  try {
    const { name, description } = frontmatter(file)
    const category = categoryBySkill.get(slug)
    if (name !== slug) errors.push(`skills/${slug}/SKILL.md: name '${name}' does not match folder '${slug}'`)
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) errors.push(`skills/${slug}/SKILL.md: name '${name}' must match ^[a-z0-9]+(?:-[a-z0-9]+)*$`)
    if (name.length > 64) errors.push(`skills/${slug}/SKILL.md: name '${name}' exceeds 64 characters`)
    if (typeof description !== 'string' || !description) errors.push(`skills/${slug}/SKILL.md: description must be a non-empty string`)
    if (description.length > 4_000) errors.push(`skills/${slug}/SKILL.md: description exceeds 4,000 characters`)
    if (typeof category !== 'string' || !category) errors.push(`skills/${slug}/SKILL.md: category must be a non-empty string`)
    if (category?.length > 200) errors.push(`skills/${slug}/SKILL.md: category exceeds 200 characters`)
    skills.push({ name, description, category })
  } catch (error) {
    errors.push(error.message)
  }
}

if (errors.length) {
  console.error(`catalog: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`)
  process.exit(1)
}

skills.sort((a, b) => a.name.localeCompare(b.name))
const output = JSON.stringify({ version: 1, count: skills.length, skills }, null, 2) + '\n'
if (Buffer.byteLength(output, 'utf8') >= 400_000) {
  console.error(`catalog.json (all ${skills.length} skills): total file must be under 400,000 bytes`)
  process.exit(1)
}
if (process.argv.includes('--check')) {
  if (!existsSync(catalogPath) || readFileSync(catalogPath, 'utf8') !== output) {
    console.error('catalog.json is stale, run: node scripts/catalog.mjs')
    process.exit(1)
  }
  console.log(`catalog: ${skills.length} skills, up to date`)
} else {
  writeFileSync(catalogPath, output)
  console.log(`catalog: wrote ${skills.length} skills`)
}
