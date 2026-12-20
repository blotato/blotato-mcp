/**
 * Reads Blotato's content skills from the package's `skills/` directory.
 *
 * Each skill is a `<name>/SKILL.md` file with YAML frontmatter (`name`,
 * `description`, and optional keys) followed by the Markdown body. The files
 * are a synced copy of the repository's root `skills/` folder, which is the one
 * maintained source shared with the Claude Code, Kiro, Hermes, Gemini CLI and
 * Grok Build packages. Run `npm run sync-skills` after changing them.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

/** Same rule as the DeepSeek Harness skill registry: kebab-case names. */
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/**
 * Split a SKILL.md file into its frontmatter fields and body.
 * Only single-line `key: value` fields are read, which is all Blotato's skills use.
 * @param {string} text - the whole file.
 * @returns {{ fields: Record<string, string>, body: string } | undefined}
 */
export function parseSkillFile(text) {
  const normalized = text.replace(/^﻿/, '').replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized)
  if (!match) return undefined
  const fields = {}
  for (const line of match[1].split('\n')) {
    const field = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (!field) continue
    let value = field[2].trim()
    if (value.length >= 2 && value[0] === value[value.length - 1] && (value[0] === '"' || value[0] === "'")) {
      value = value.slice(1, -1)
    }
    fields[field[1]] = value
  }
  return { fields, body: match[2].trimStart() }
}

/**
 * Load every valid skill under `dir`. Invalid entries are reported through
 * `onWarning` and skipped, so one bad file never hides the others.
 * @param {string} dir - directory holding `<name>/SKILL.md` folders.
 * @param {(message: string) => void} [onWarning]
 * @returns {{ name: string, description: string, content: string, path: string, dir: string }[]}
 */
export function loadSkills(dir, onWarning = () => {}) {
  if (!existsSync(dir)) return []
  const skills = []
  for (const entry of readdirSync(dir).sort()) {
    const skillDir = join(dir, entry)
    const file = join(skillDir, 'SKILL.md')
    if (!statSync(skillDir).isDirectory() || !existsSync(file)) continue
    const parsed = parseSkillFile(readFileSync(file, 'utf8'))
    const name = parsed?.fields.name
    const description = parsed?.fields.description
    if (!parsed || !name || !SKILL_NAME.test(name) || !description) {
      onWarning(`dsh-blotato: skipped ${file}: it needs frontmatter with a kebab-case name and a description`)
      continue
    }
    if (name !== entry) {
      onWarning(`dsh-blotato: skipped ${file}: its name "${name}" does not match its folder "${entry}"`)
      continue
    }
    skills.push({ name, description, content: parsed.body, path: file, dir: skillDir })
  }
  return skills
}
