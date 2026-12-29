# @blotato/dsh-blotato

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (`dsh`) plugin for [Blotato](https://www.blotato.com). It connects the agent to Blotato's hosted MCP server with your Blotato API key and adds Blotato's content skills.

**npm:** [`@blotato/dsh-blotato`](https://www.npmjs.com/package/@blotato/dsh-blotato) · **source:** [blotato/blotato-mcp](https://github.com/blotato/blotato-mcp/tree/main/plugins/dsh-blotato)

## Before you start

* A Blotato account (7-day free trial, then a paid plan). API and MCP access are included in the 7-day free trial and on every paid plan. See [pricing](https://www.blotato.com/pricing).
* At least one social account connected in [Accounts](https://my.blotato.com/accounts).
* A Blotato API key from [Settings → API](https://my.blotato.com/settings/api). Generating an API key doesn't end the trial.
* DeepSeek Harness 0.3.0 or 0.4.0 (release candidates included), Node.js 24.22.3 or newer (24.x), and `pnpm` on your PATH.

## Install

From npm:

```bash
dsh plugin --profile web add @blotato/dsh-blotato
```

Or from this repository:

```bash
dsh plugin --profile web add "github:blotato/blotato-mcp#path:/plugins/dsh-blotato"
```

Then give the plugin your API key as the `BLOTATO_API_KEY` credential. Any one of these works, in this order of precedence:

1. Save it as `BLOTATO_API_KEY` in the Harness credential settings.
2. Set it in the environment that starts dsh: `export BLOTATO_API_KEY=your-api-key`.
3. Add `BLOTATO_API_KEY=your-api-key` to your project's `.env` or to `$DSH_HOME/.env`.

Restart the profile and start a new session. Ask the agent "Use Blotato to list my connected social accounts." A list of accounts, or an empty list, means the connection works. Keep the key out of chat, `cordis.patch.yml` and the repository.

## What you get

The bundle mounts two rows:

| Row | Package | Role |
| --- | --- | --- |
| `blotato` | `@blotato/dsh-blotato` (this package) | Registers Blotato's 12 content skills and logs a warning when `BLOTATO_API_KEY` is missing |
| `blotato-mcp` | `@deepseek-ai/dsh-mcp-client` (ships with dsh) | Connects to `https://mcp.blotato.com/mcp` over Streamable HTTP and registers Blotato's tools as `mcp__blotato__*` |

The tools come from the server when the agent connects, for example `mcp__blotato__blotato_list_accounts`, `mcp__blotato__blotato_create_post` and `mcp__blotato__blotato_get_post_status`. See the [tools reference](https://help.blotato.com/start-with-an-ai-agent/mcp/tools).

The skills are the same ones the Claude Code, Kiro, Hermes, Gemini CLI and Grok Build plugins use:

| Skill | What it does |
| --- | --- |
| `content-coach` | Takes a beginner from "I don't know what to post" to a scheduled post |
| `brand-brief` | Captures what you sell, who buys, your strong opinion, and your voice |
| `viral-hooks` | Picks and fills in a proven hook from a library of 100 |
| `post-writer` | Writes a full post for one platform, then grades and improves it |
| `post-grader` | Scores a draft out of 10 and lists the top 3 fixes |
| `repurpose` | Turns a blog post, newsletter, or transcript into a week of posts |
| `post-scheduler` | Publishes or schedules an approved post through Blotato |
| `automate-twitter`, `automate-instagram`, `automate-facebook`, `automate-youtube`, `automate-linkedin` | Walk a beginner through their first scheduled post on that platform |

Skills never publish without your approval.

## Configuration

Override the `blotato` row in your profile's `cordis.patch.yml`. A bare `id:` configures the existing row:

```yaml
- id: blotato
  config:
    skills: false   # keep only the MCP tools
```

| Field | Default | Description |
| --- | --- | --- |
| `skills` | `true` | Register Blotato's content skills |

## Troubleshooting

* **No Blotato tools appear.** The terminal that runs dsh shows `dsh-blotato: no Blotato API key found`. Set `BLOTATO_API_KEY` as described above and restart the profile. Until then the `blotato-mcp` row waits for the credential and the rest of dsh keeps working.
* **The key is wrong or expired.** The Blotato tools still appear, but every call answers `Invalid API key or auth session`. Create a new key in [Settings → API](https://my.blotato.com/settings/api), update the credential, and restart the profile.
* **The wrong Blotato account appears.** The key belongs to another Blotato account. Replace it with a key from the account you want to post from.

## Network endpoints, credentials and data

* The only endpoint the bundle configures is `https://mcp.blotato.com/mcp`. Every request carries your key in the `blotato-api-key` header and `x-blotato-client: deepseek-harness`.
* Blotato can return account details, analytics, comments and private messages. Approved uploads can send file bytes to a signed HTTPS storage URL that Blotato returns. Blotato can fetch URLs you supply and sends content to your connected platforms.
* Publishing, replies and DMs reach real people. Scheduled posts and enabled automations run later without another prompt. Media generation can spend credits.
* The plugin itself reads only its own skill files and checks whether the credential is set. It doesn't read the key, run scripts, start a local server or send analytics.

See the [Blotato privacy policy](https://www.blotato.com/privacy-policy) and [terms of service](https://www.blotato.com/terms-of-service). Contact [support@blotato.com](mailto:support@blotato.com) for help, and see [SECURITY.md](https://github.com/blotato/blotato-mcp/blob/main/SECURITY.md) to report a security issue.

## Development

The skills in `skills/` are a copy of the repository's root [`skills/`](../../skills) folder. Edit them there, then run:

```bash
cd plugins/dsh-blotato
npm run sync-skills
npm test
```

The tests fail when the copy is out of date. Link a local checkout into a profile with `dsh plugin --profile web add /absolute/path/to/blotato-mcp/plugins/dsh-blotato`.

## License

MIT
