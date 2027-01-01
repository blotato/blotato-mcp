/**
 * @blotato/dsh-blotato provider plugin.
 *
 * The bundle's cordis.patch.yml mounts this plugin beside one
 * `@deepseek-ai/dsh-mcp-client` row that connects to Blotato's hosted MCP
 * server. This plugin:
 *
 * - registers Blotato's content skills (brand brief, hooks, post writing,
 *   grading, repurposing, scheduling, first-post walkthroughs) on `ctx.skills`;
 * - checks the `BLOTATO_API_KEY` credential through `ctx.credentials` and logs
 *   a clear warning when it is missing. It never reads or logs the key itself:
 *   the mcp-client row resolves it at connect time.
 *
 * Named exports only (no default export): a default export makes the Loader
 * collapse the namespace and drop `apply`.
 */
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadSkills } from './skills.js'

/** Stable Cordis plugin name. */
export const name = 'dsh-blotato'

/** Credential reference the mcp-client row reads through `${credential:BLOTATO_API_KEY}`. */
export const API_KEY_REF = 'BLOTATO_API_KEY'

/** Blotato's hosted MCP endpoint, the only network endpoint the bundle configures. */
export const MCP_URL = 'https://mcp.blotato.com/mcp'

/** Where users create an API key. */
export const API_KEY_PAGE = 'https://my.blotato.com/settings/api'

/** Skills shipped inside the package (a synced copy of the repository's root `skills/`). */
export const SKILLS_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills')

/** Message logged when no API key is configured. */
export const MISSING_KEY_MESSAGE =
  `dsh-blotato: no Blotato API key found, so the blotato MCP server registers no tools. ` +
  `Create a key at ${API_KEY_PAGE} (Blotato account, 7-day free trial then a paid plan), then save it as the ${API_KEY_REF} credential, ` +
  `set ${API_KEY_REF} in the environment that starts dsh, or add it to $DSH_HOME/.env, and restart the profile.`

/**
 * @param {object} ctx - plugin context.
 * @param {{ skills?: boolean, skillsDir?: string }} [config] - `skills: false` turns the skills off.
 */
export function apply(ctx, config = {}) {
  const log = ctx.logger ?? console

  ctx.inject(['credentials'], async (cctx) => {
    try {
      const info = await cctx.credentials.describe(API_KEY_REF)
      if (info?.configured) {
        log.info?.(`dsh-blotato: ${API_KEY_REF} is configured (from ${info.source ?? 'the credential store'}); connecting to ${MCP_URL}`)
      } else {
        log.warn?.(MISSING_KEY_MESSAGE)
        // dsh doesn't print plugin logs in the terminal, so say it there too.
        process.stderr.write(`${MISSING_KEY_MESSAGE}\n`)
      }
    } catch (error) {
      log.warn?.(`dsh-blotato: could not check the ${API_KEY_REF} credential: ${error?.message ?? error}`)
    }
  })

  if (config?.skills === false) return

  const skills = loadSkills(config?.skillsDir ?? SKILLS_DIR, (message) => log.warn?.(message))
  if (skills.length === 0) {
    log.warn?.(`dsh-blotato: no skills found in ${config?.skillsDir ?? SKILLS_DIR}; only the MCP tools are available`)
    return
  }

  ctx.inject(['skills'], (sctx) => {
    if (typeof sctx.skills?.register !== 'function') return
    for (const skill of skills) {
      sctx.skills.register({
        name: skill.name,
        description: skill.description,
        content: skill.content,
        path: skill.path,
        source: 'runtime',
        resourceBase: { kind: 'directory', path: skill.dir },
        invocation: { modelInvocable: true, userInvocable: true },
      })
    }
  })
}
