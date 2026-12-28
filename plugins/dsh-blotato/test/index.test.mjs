import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as plugin from '../lib/index.js'
import { loadSkills, parseSkillFile } from '../lib/skills.js'

const here = dirname(fileURLToPath(import.meta.url))
const packageDir = join(here, '..')
const rootSkills = join(packageDir, '..', '..', 'skills')

/** A fake Cordis context that records what the plugin does. */
function fakeContext({ credential } = {}) {
  const logs = { info: [], warn: [] }
  const registered = []
  const pending = []
  const ctx = {
    logger: {
      info: (message) => logs.info.push(message),
      warn: (message) => logs.warn.push(message),
    },
    inject(deps, callback) {
      if (deps[0] === 'credentials') {
        pending.push(callback({
          credentials: {
            async describe(ref) {
              assert.equal(ref, 'BLOTATO_API_KEY')
              if (credential instanceof Error) throw credential
              return credential ?? { configured: false, writable: true }
            },
          },
        }))
      } else if (deps[0] === 'skills') {
        pending.push(callback({ skills: { register(skill) { registered.push(skill); return () => {} } } }))
      } else {
        assert.fail(`unexpected inject ${deps}`)
      }
    },
  }
  return { ctx, logs, registered, settle: () => Promise.all(pending) }
}

test('named exports only, with a stable plugin name', () => {
  assert.equal(plugin.name, 'dsh-blotato')
  assert.equal(typeof plugin.apply, 'function')
  assert.equal('default' in plugin, false)
  assert.equal(plugin.MCP_URL, 'https://mcp.blotato.com/mcp')
})

test('parseSkillFile reads single-line frontmatter and the body', () => {
  const parsed = parseSkillFile('---\r\nname: demo-skill\r\ndescription: "Does a thing: well."\r\nallowed-tools: AskUserQuestion\r\n---\r\n\r\n# Demo\r\nBody\r\n')
  assert.deepEqual(parsed.fields, { name: 'demo-skill', description: 'Does a thing: well.', 'allowed-tools': 'AskUserQuestion' })
  assert.equal(parsed.body, '# Demo\nBody\n')
  assert.equal(parseSkillFile('# no frontmatter'), undefined)
})

test('loadSkills skips invalid skills with a warning', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-blotato-'))
  try {
    mkdirSync(join(dir, 'good-skill'))
    writeFileSync(join(dir, 'good-skill', 'SKILL.md'), '---\nname: good-skill\ndescription: Works.\n---\nBody')
    mkdirSync(join(dir, 'Bad_Name'))
    writeFileSync(join(dir, 'Bad_Name', 'SKILL.md'), '---\nname: Bad_Name\ndescription: Nope.\n---\nBody')
    mkdirSync(join(dir, 'mismatch'))
    writeFileSync(join(dir, 'mismatch', 'SKILL.md'), '---\nname: other-name\ndescription: Nope.\n---\nBody')
    const warnings = []
    const skills = loadSkills(dir, (message) => warnings.push(message))
    assert.deepEqual(skills.map((skill) => skill.name), ['good-skill'])
    assert.equal(warnings.length, 2)
    assert.deepEqual(loadSkills(join(dir, 'missing')), [])
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('the package ships all of Blotato\'s skills', () => {
  const warnings = []
  const skills = loadSkills(plugin.SKILLS_DIR, (message) => warnings.push(message))
  assert.deepEqual(warnings, [])
  const packaged = readdirSync(plugin.SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(plugin.SKILLS_DIR, entry.name, 'SKILL.md')))
    .map((entry) => entry.name)
    .sort()
  assert.ok(packaged.length > 0, 'the package has skills')
  assert.deepEqual(skills.map((skill) => skill.name).sort(), packaged)
  assert.ok(skills.some((skill) => skill.name === 'post-scheduler'))
  for (const skill of skills) {
    assert.ok(skill.description.length > 0, `${skill.name} has a description`)
    assert.ok(skill.content.length > 0, `${skill.name} has a body`)
  }
})

test('the shipped skills match the repository\'s root skills/ folder', { skip: !existsSync(rootSkills) && 'not in a blotato-mcp checkout' }, () => {
  const list = (dir) => readdirSync(dir, { recursive: true }).map(String).sort()
  const shipped = list(plugin.SKILLS_DIR)
  assert.deepEqual(shipped, list(rootSkills), 'run `npm run sync-skills` in plugins/dsh-blotato')
  for (const file of shipped) {
    const path = join(rootSkills, file)
    if (!existsSync(path) || !file.endsWith('.md')) continue
    assert.equal(readFileSync(join(plugin.SKILLS_DIR, file), 'utf8'), readFileSync(path, 'utf8'), `${file} is out of date: run \`npm run sync-skills\``)
  }
})

test('apply registers the skills and reports a configured key', async () => {
  const { ctx, logs, registered, settle } = fakeContext({ credential: { configured: true, source: 'env', writable: true } })
  plugin.apply(ctx, {})
  await settle()
  const loaded = loadSkills(plugin.SKILLS_DIR)
  assert.ok(loaded.length > 0)
  assert.deepEqual(registered.map((skill) => skill.name).sort(), loaded.map((skill) => skill.name).sort())
  const scheduler = registered.find((skill) => skill.name === 'post-scheduler')
  assert.equal(scheduler.source, 'runtime')
  assert.deepEqual(scheduler.invocation, { modelInvocable: true, userInvocable: true })
  assert.equal(scheduler.resourceBase.kind, 'directory')
  assert.ok(scheduler.content.startsWith('# Post Scheduler'))
  assert.deepEqual(logs.warn, [])
  assert.match(logs.info[0], /BLOTATO_API_KEY is configured \(from env\)/)
})

test('apply warns clearly when the API key is missing', async () => {
  const { ctx, logs, settle } = fakeContext()
  plugin.apply(ctx, { skills: false })
  await settle()
  assert.deepEqual(logs.warn, [plugin.MISSING_KEY_MESSAGE])
  assert.match(plugin.MISSING_KEY_MESSAGE, /registers no tools/)
  assert.match(plugin.MISSING_KEY_MESSAGE, /my\.blotato\.com\/settings\/api/)
})

test('apply survives a failing credentials check', async () => {
  const { ctx, logs, settle } = fakeContext({ credential: new Error('store locked') })
  plugin.apply(ctx, { skills: false })
  await settle()
  assert.match(logs.warn[0], /could not check the BLOTATO_API_KEY credential: store locked/)
})

test('skills: false registers no skills', async () => {
  const { ctx, registered, settle } = fakeContext({ credential: { configured: true } })
  plugin.apply(ctx, { skills: false })
  await settle()
  assert.equal(registered.length, 0)
})

test('the patch wires the provider and one mcp-client row without a key', () => {
  const patch = readFileSync(join(packageDir, 'cordis.patch.yml'), 'utf8')
  assert.match(patch, /- id: blotato\n\s+name: '@blotato\/dsh-blotato'/)
  assert.match(patch, /name: '@deepseek-ai\/dsh-mcp-client'/)
  assert.match(patch, /inject: \[credentials\]/)
  assert.match(patch, /serverName: blotato\n/)
  assert.match(patch, /transport: streamable-http/)
  assert.match(patch, /url: https:\/\/mcp\.blotato\.com\/mcp\n/)
  assert.match(patch, /expandTemplates: true/)
  assert.match(patch, /blotato-api-key: '\$\{credential:BLOTATO_API_KEY\}'/)
  assert.match(patch, /x-blotato-client: deepseek-harness/)
  assert.doesNotMatch(patch, /Authorization:/)
})

test('the manifest declares the bundle and ships every runtime file', () => {
  const pkg = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8'))
  assert.equal(pkg.name, '@blotato/dsh-blotato')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  for (const entry of ['lib/', 'skills/', 'cordis.patch.yml', 'locale/*.json', 'icon.png', 'LICENSE', 'README.md']) {
    assert.ok(pkg.files.includes(entry), `files includes ${entry}`)
  }
  assert.equal(pkg.exports['./icon'], './icon.png')
  assert.match(pkg.engines.dsh, /^>=0\.3\.0-rc\.\d+ <0\.5\.0-0$/)
  assert.equal(pkg.repository.directory, 'plugins/dsh-blotato')
  for (const keyword of ['dsh', 'dsh-plugin', 'deepseek-harness']) assert.ok(pkg.keywords.includes(keyword))
  const locale = JSON.parse(readFileSync(join(packageDir, 'locale', 'en.json'), 'utf8'))
  assert.equal(locale.meta.title, 'Blotato')
})
