// Copy the repository's root skills/ folder into this package, so the npm
// package and GitHub subdirectory installs carry the same skills as the other
// Blotato plugins. The root skills/ folder stays the one place to edit them.
//
// Usage (from plugins/dsh-blotato): npm run sync-skills
import { cpSync, existsSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = join(packageDir, '..', '..', 'skills')
const target = join(packageDir, 'skills')

if (!existsSync(source)) {
  console.error(`sync-skills: ${source} not found. Run this from a blotato-mcp checkout.`)
  process.exit(1)
}

rmSync(target, { recursive: true, force: true })
cpSync(source, target, { recursive: true })
console.log(`sync-skills: copied ${source} to ${target}`)
