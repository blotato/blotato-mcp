<p align="center">
  <img src="images/blotato-logo.png" alt="Blotato" width="160">
</p>

<h1 align="center">Blotato MCP Server</h1>

<p align="center">
  <b>
  The official Model Context Protocol (MCP) server for Blotato.
  </b>
</p>

<!-- Line 1 · Project -->
<p align="center">
  <a href="https://github.com/blotato/blotato-mcp"><img src="https://img.shields.io/badge/Official-Blotato-6D28D9" alt="Official Blotato Server"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue" alt="License: MIT"></a>
</p>

<!-- Line 2 · Protocol & access -->
<p align="center">
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/Model_Context_Protocol-compatible-000000?logo=modelcontextprotocol&logoColor=white" alt="Model Context Protocol compatible"></a>
  <a href="server.json"><img src="https://img.shields.io/badge/MCP_Registry-com.blotato-000000?logo=modelcontextprotocol&logoColor=white" alt="MCP Registry: com.blotato"></a>
  <a href="https://help.blotato.com/api-and-mcp-concepts/authentication"><img src="https://img.shields.io/badge/Auth-OAuth_2.1%20%7C%20API%20key-2EBC4F" alt="Auth: OAuth 2.1 or API key"></a>
</p>

<!-- Line 3 · Native connectors -->
<p align="center">
  <a href="https://claude.ai/directory/blotato"><img src="https://img.shields.io/badge/Claude-Connector_directory-D97757?logo=claude&logoColor=white" alt="Listed in the Claude connector directory"></a>
  <a href="https://chatgpt.com/plugins/plugin_asdk_app_6ad1c468acb88191b46d69457b4f4f86"><img src="https://img.shields.io/badge/ChatGPT-Plugins_directory-10A37F" alt="Listed in the ChatGPT Plugins directory"></a>
  <a href="https://skills.sh/blotato/blotato-mcp"><img src="https://skills.sh/b/blotato/blotato-mcp" alt="Blotato content skills on skills.sh"></a>
</p>

<p align="center">
  <a href="https://help.blotato.com/start-with-an-ai-agent/mcp/setup"><b>Getting started</b></a> ·
  <a href="https://help.blotato.com/start-with-an-ai-agent/mcp/tools"><b>Tools reference</b></a> ·
  <a href="https://help.blotato.com/start-with-an-ai-agent/mcp/examples"><b>Example prompts</b></a> ·
  <a href="https://help.blotato.com"><b>Help center</b></a>
</p>

---

Blotato offers social media APIs for AI agents, helping businesses and agencies with scheduling posts, comment-to-DM automations, messaging, comments, and analytics.

Use Blotato to grow your business, automate marketing, sell smarter by turning engagement into sales, and save 20+ hours per week. Easily post content across all platforms, respond to comments and messages, set up DM automations to send LINK when someone comments WORD, and track analytics to see what's working.

Blotato supports all major social media platforms, such as Instagram, TikTok, YouTube, and 20+ other platforms - including support for stories and trial reels. Blotato is designed to work with all AI agents, plus unlimited whitelabeling for agencies.

---

## Before you start

Check that you meet the following requirements before you set up the server:

* A Blotato account. API and MCP access are included in the 7-day free trial and on every paid plan. See [pricing](https://www.blotato.com/pricing).
* At least one social account connected in [Accounts](https://my.blotato.com/accounts). You can connect the server first, but publishing needs a connected account.
* Access to **the AI client of your choice**, and a browser to complete the OAuth 2.1 sign-in.
* For clients that use an API key instead of OAuth, a key from [Settings → API](https://my.blotato.com/settings/api).

---

## Quick start

Blotato is listed in the Claude and ChatGPT directories. Pick your client below to add it without editing any config.

<table align="center">
  <tr>
    <td align="center" width="220">
      <a href="https://claude.ai/directory/blotato">
        <img src="https://img.shields.io/badge/Claude-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Add to Claude"><br>
        <b>Add to Claude</b>
      </a>
      <br><sub>Schedule social posts and manage DMs from Claude.</sub>
    </td>
    <td align="center" width="220">
      <a href="https://chatgpt.com/plugins/plugin_asdk_app_6ad1c468acb88191b46d69457b4f4f86">
        <img src="https://img.shields.io/badge/ChatGPT-10A37F?style=for-the-badge" alt="Add to ChatGPT"><br>
        <b>Add to ChatGPT</b>
      </a>
      <br><sub>Schedule social posts and manage DMs from ChatGPT.</sub>
    </td>
  </tr>
</table>

### Let your agent do the setup

Ask your coding agent to configure the server and guide you through sign-in.

```
Set up Blotato MCP for this agent using the official setup guide at
https://help.blotato.com/start-with-an-ai-agent/mcp/setup
and the MCP server URL https://mcp.blotato.com/mcp. Then start the Blotato
authentication flow so I can sign in, and verify the connection by calling
blotato_list_accounts.
```

Or add the server manually with your client's own command:

| Client | Command or configuration |
| --- | --- |
| Claude Code, with content skills | `/plugin marketplace add blotato/blotato-mcp`, then `/plugin install blotato@blotato`, then run `/mcp` to authenticate |
| Claude Code, server only | `claude mcp add --transport http blotato https://mcp.blotato.com/mcp`, then run `/mcp` in a session to authenticate |
| Claude.ai, Desktop, and Cowork | **Customize → Connectors → Browse connectors**, then search for **Blotato** |
| ChatGPT.com, Desktop, and Codex | **Plugins**, then search for **Blotato** and choose **Install plugin** |
| Codex CLI | `codex mcp add blotato --url https://mcp.blotato.com/mcp`, then `codex mcp login blotato` |
| Kiro | In **Powers → Add Custom Power → Import power from a repository URL**, paste `https://github.com/blotato/blotato-mcp` to get the MCP server and content skills together ([guide](https://help.blotato.com/start-with-an-ai-agent/mcp/setup#kiro)) |
| Hermes Agent | `hermes plugins install blotato/blotato-mcp`, then `hermes plugins enable blotato` and `hermes mcp login blotato`, for the server and content skills ([guide](https://help.blotato.com/start-with-an-ai-agent/mcp/setup#hermes)) |
| Devin CLI | `devin plugins install blotato/blotato-mcp`, then `devin mcp login blotato`, for the server and content skills ([guide](https://help.blotato.com/start-with-an-ai-agent/mcp/setup#devin)) |
| Antigravity CLI | `agy plugin install https://github.com/blotato/blotato-mcp`, then run `/mcp` and choose **Authenticate** on **blotato**, for the server and content skills ([guide](.antigravity-plugin/README.md)) |
| Cursor | Add the server to `~/.cursor/mcp.json` with a `blotato-api-key` header ([guide](https://help.blotato.com/start-with-an-ai-agent/mcp/setup#cursor)) |
| VS Code | Add the server to `.vscode/mcp.json` with a `blotato-api-key` header ([guide](https://help.blotato.com/start-with-an-ai-agent/mcp/setup#vs-code)) |
| JetBrains IDEs (AI Assistant) | In **Settings → Tools → AI Assistant → Model Context Protocol (MCP)**, choose **Add**, then paste `{ "mcpServers": { "blotato": { "url": "https://mcp.blotato.com/mcp", "headers": { "blotato-api-key": "YOUR_API_KEY" } } } }`. Works in AI Chat's Chat mode. JetBrains says AI Assistant is no longer supported after January 8, 2027, as it moves to Air |
| JetBrains Air (in IDEs) | In **Settings → AI → Air → MCP Servers**, choose **Edit MCPs**, then add `{ "mcpServers": { "blotato": { "url": "https://mcp.blotato.com/mcp" } } }`. Click **Sign in** on the **blotato** server to sign in with your Blotato account (OAuth, no API key needed). Works with the Junie agent |
| Xcode (GitHub Copilot for Xcode) | In Copilot chat, choose **Configure MCP server → Edit Config**, then add the server to `mcp.json` with a `blotato-api-key` header. Needs a GitHub Copilot license |
| Gemini CLI, with content skills | `gemini extensions install https://github.com/blotato/blotato-mcp`, then run `/mcp auth blotato` in a session to sign in |
| Grok Build, with content skills | In `/plugins`, open the **Marketplace** tab and install **blotato**. Until it's listed there, run `grok plugin install blotato/blotato-mcp --trust`. Then open `/mcps`, select **blotato** and press `i` to sign in |
| DeepSeek Harness, with content skills | `dsh plugin --profile web add @blotato/dsh-blotato`, then set your API key as `BLOTATO_API_KEY` ([guide](plugins/dsh-blotato/README.md)) |
| Any other MCP client | Use the server URL `https://mcp.blotato.com/mcp` |

After setup, ask your client to list your connected Blotato accounts. A list of accounts, or an empty list, means the connection works.

> [!TIP]
> For step-by-step setup for each client, see [Connect your AI client](https://help.blotato.com/start-with-an-ai-agent/mcp/setup). You can also open [Settings → API](https://my.blotato.com/settings/api) in Blotato for a client selector.

---

## Privacy, permissions and data

Your AI client sends tool inputs to `https://mcp.blotato.com/mcp` and receives results that can include account details, analytics, comments and private messages. Browser sign-in uses the authorization service advertised by that endpoint, and your client stores the tokens. If you use an API key, keep it in your client's secret settings or an environment variable, never in chat, files, the repository or logs.

* Approved uploads can send file bytes to a signed HTTPS storage URL returned by Blotato. Blotato can retrieve URLs you supply and send content to your connected platforms.
* Publishing, replies and DM automations can reach real people. Scheduled posts and enabled automations may run later without another prompt. Media generation can spend credits.
* The content skills read material you select and can save `brand-brief.md` in your working folder. They link to Blotato's website, help center and account settings. This repository adds no local server, background service or analytics script.
* Share only the data a task needs. Review claims, media rights, recipients, timing and costs before approving an action. If your AI client can ask for approval before tools that publish or change anything, keep that on. For comment-to-DM workflows, tell readers what a keyword will trigger, send only the requested follow-up and avoid unsolicited bulk messages.

See the [Blotato privacy policy](https://www.blotato.com/privacy-policy), [terms of service](https://www.blotato.com/terms-of-service) and [security reporting instructions](SECURITY.md). Contact [support@blotato.com](mailto:support@blotato.com) for help.

---

## Example workflows

Once connected, you can run tasks like these from your client.

### Publishing and scheduling

* "Post 'Live Q&A tonight. Drop your questions in the comments' to my LinkedIn tomorrow at 10am."
* "Schedule this LinkedIn post for Tuesday at 9am Eastern and put the other two in my next open slots."

### Content calendar

* "What goes out next week? Move Thursday's post to Friday."
* "Move all my posts scheduled for Friday to Monday at the same times."

### Comments and DMs

* "Reply to the new comments on yesterday's Instagram post."
* "When someone comments GUIDE on any of my Instagram posts, DM them asking for their email, then DM them my guide."

### Content and visuals

* "Summarize this YouTube video in 2–3 sentences and give me three takeaways."
* "Create a LinkedIn and Facebook post about my product launch, with a newspaper infographic."

> [!NOTE]
> A publish call returns a receipt, not proof that the post went live. Ask your client to check the post with `blotato_get_post_status`. Scheduled posts report `scheduled` until their time comes.

For more, see [Example prompts](https://help.blotato.com/start-with-an-ai-agent/mcp/examples).

---

## Content skills

The [`skills/`](skills/) folder holds content skills that teach your AI client how to write, grade, and schedule posts with Blotato. Install Blotato as a plugin in your AI client (see [Quick start](#quick-start)) to get them along with the server.

To add only the skills to any agent that supports them, use the [skills CLI](https://skills.sh/blotato/blotato-mcp):

```bash
npx skills add blotato/blotato-mcp
```

Scheduling and automation skills need the Blotato server connected as well (see [Quick start](#quick-start)). Without it, `post-scheduler` gives you the post to copy and paste.

| Skill | What it does |
| --- | --- |
| [`content-coach`](skills/content-coach/SKILL.md) | Takes a beginner from "I don't know what to post" to a scheduled post |
| [`brand-brief`](skills/brand-brief/SKILL.md) | Captures what you sell, who buys, your strong opinion, and your voice |
| [`viral-hooks`](skills/viral-hooks/SKILL.md) | Picks and fills in a proven hook from a library of 100 |
| [`post-writer`](skills/post-writer/SKILL.md) | Writes a full post for one platform, then grades and improves it |
| [`post-grader`](skills/post-grader/SKILL.md) | Scores a draft out of 10 and lists the top 3 fixes |
| [`repurpose`](skills/repurpose/SKILL.md) | Turns a blog post, newsletter, or transcript into a week of posts |
| [`post-scheduler`](skills/post-scheduler/SKILL.md) | Publishes or schedules an approved post through Blotato |
| [`automate-twitter`](skills/automate-twitter/SKILL.md) | Walks a beginner through their first scheduled X post |
| [`automate-instagram`](skills/automate-instagram/SKILL.md) | Walks a beginner through their first scheduled Reel and a comment-to-DM automation |
| [`automate-facebook`](skills/automate-facebook/SKILL.md) | Walks a beginner through their first scheduled Page Reel and a comment-to-DM automation |
| [`automate-youtube`](skills/automate-youtube/SKILL.md) | Walks a beginner through their first scheduled YouTube Short |
| [`automate-linkedin`](skills/automate-linkedin/SKILL.md) | Walks a beginner through their first scheduled LinkedIn video |

Skills never publish without your approval. When your client can save files, the brand brief is saved as `brand-brief.md` in your working folder. Otherwise, save it to your project's files or instructions so your client can find it next time.

---

## Supported platforms

| Platform | Posts | Analytics | Comments | DMs | Automations |
| --- | --- | --- | --- | --- | --- |
| X | ✅ | ✅ | - | - | - |
| Instagram | ✅ | ✅ | ✅ | ✅ | ✅ |
| Facebook | ✅ | ✅ | ✅ | ✅ | ✅ |
| LinkedIn | ✅ | - | - | - | - |
| TikTok | ✅ | ✅ | - | - | - |
| YouTube | ✅ | ✅ | - | - | - |
| Threads | ✅ | ✅ | - | - | - |
| Pinterest | ✅ | ✅ | - | - | - |
| Bluesky | ✅ | ✅ | - | - | - |
| Slack | ✅ | - | - | - | - |
| Discord | ✅ | - | - | - | - |
| Google Business Profile | ✅ | - | - | - | - |
| Telegram | ✅ | - | - | - | - |

## Tools

### Accounts

| Tool | Description |
| --- | --- |
| `blotato_get_user` | Get account info and verify connection |
| `blotato_list_accounts` | List connected social accounts and subaccounts |
| `blotato_list_pinterest_boards` | List a Pinterest account's boards for publishing pins |

### Credits

| Tool | Description |
| --- | --- |
| `blotato_get_credits` | Get remaining credits and current credit pricing |

### Publishing

| Tool | Description |
| --- | --- |
| `blotato_create_post` | Publish or schedule a post to a connected account |
| `blotato_get_post_status` | Check the status of a submitted post |
| `blotato_list_posts` | List scheduled, published, and failed posts |

### Content calendar

| Tool | Description |
| --- | --- |
| `blotato_list_schedules` | List upcoming scheduled posts |
| `blotato_get_schedule` | Get one scheduled post's details |
| `blotato_update_schedule` | Change a scheduled post's content or time |
| `blotato_delete_schedule` | Delete a scheduled post and cancel publishing |

### Analytics

| Tool | Description |
| --- | --- |
| `blotato_list_top_posts` | List top-ranked published posts |
| `blotato_get_post_analytics` | Get latest metrics and history for one post |

### Comments

| Tool | Description |
| --- | --- |
| `blotato_list_comments` | List comments on published posts |
| `blotato_get_comment` | Get a single comment by ID |
| `blotato_post_comment` | Comment on or reply to Instagram and Facebook posts |

### Messages

| Tool | Description |
| --- | --- |
| `blotato_list_conversations` | List DM conversations |
| `blotato_get_conversation` | Get a single conversation by ID |
| `blotato_list_messages` | List direct messages |
| `blotato_get_message` | Get a single message and its delivery status |
| `blotato_send_message` | Send a DM or private reply to a comment |

### DM automations

| Tool | Description |
| --- | --- |
| `blotato_create_automation` | Create a DM automation, saved as a draft |
| `blotato_list_automations` | List DM automations with selected metrics |
| `blotato_update_automation` | Update an automation's message, triggers, gates, or webhook |
| `blotato_update_automation_trigger` | Turn a single automation trigger on/off |
| `blotato_delete_automation` | Archive a DM automation and stop new runs |
| `blotato_list_automation_runs` | List an automation's runs |
| `blotato_list_automation_logs` | List automation run logs |
| `blotato_get_automation_analytics` | Get automation analytics/stats |

### Content extraction

| Tool | Description |
| --- | --- |
| `blotato_create_source` | Extract content from a URL or text |
| `blotato_get_source_status` | Check the status of a source extraction |

### Images and videos

| Tool | Description |
| --- | --- |
| `blotato_list_design_templates` | List templates for images, carousels, slideshows, and videos |
| `blotato_create_design` | Create an image, carousel, or video from a template |
| `blotato_get_design_status` | Check the status of a design |

### Media

| Tool | Description |
| --- | --- |
| `blotato_create_presigned_upload_url` | Get a URL for uploading a local file |
| `blotato_upload_media` | Upload an image or video from a chat attachment or URL |

> [!NOTE]
> For every tool's parameters and behavior, see the [Tools reference](https://help.blotato.com/start-with-an-ai-agent/mcp/tools).

---

## How it works

### OAuth

1. Your client connects to the hosted server over Streamable HTTP:

   ```
   https://mcp.blotato.com/mcp
   ```

2. Clients that support OAuth open a browser sign-in. Sign in to the Blotato account you want the client to post from, then approve access.
3. Once connected, the client calls Blotato tools on your behalf, against the social accounts connected to that Blotato account.

### API key authentication

For clients that don't support OAuth, send your Blotato API key in a header. Use the full key, including any trailing `=` characters.

| Header | Value |
| --- | --- |
| `blotato-api-key` | `YOUR_API_KEY` |

Keep API keys in your personal client configuration, not in shared project files. See [Authentication](https://help.blotato.com/api-and-mcp-concepts/authentication).

### Network endpoints and credentials

The plugins and configs in this repo point your client at these endpoints only. They add no local server, scripts or analytics.

| Endpoint | Used for |
| --- | --- |
| `https://mcp.blotato.com/mcp` | The MCP server (Streamable HTTP). Some clients also send an `x-blotato-client` header with their name |
| `https://mcp.blotato.com/.well-known/oauth-protected-resource` | OAuth discovery |
| `https://wxdcgvcmzxbhntwttnkd.supabase.co/auth/v1` | Blotato's authorization server: sign-in, tokens and dynamic client registration |
| `https://my.blotato.com` | Blotato sign-in, consent and API key pages |
| Signed HTTPS upload URLs returned by Blotato | Uploading a local file you approve |

Credentials: a Blotato account through OAuth, or a Blotato API key in the `blotato-api-key` header (or `Authorization: Bearer`).

---

## Repository contents

The server itself runs as a hosted service at `mcp.blotato.com` and isn't part of this repo. This repo holds its public-facing pieces:

| File | Purpose |
| --- | --- |
| [`server.json`](server.json) | Entry for the [MCP Registry](https://registry.modelcontextprotocol.io/?q=blotato) (`com.blotato/mcp`) |
| [`plugin.json`](plugin.json) | Agent Plugins v1 manifest for clients that support portable plugins |
| [`mcp.json`](mcp.json) | Portable MCP server config |
| [`.mcp.json`](.mcp.json) | Native MCP config for clients such as Claude Code |
| [`.claude-plugin/`](.claude-plugin/) | Claude Code plugin and marketplace manifests |
| [`gemini-extension.json`](gemini-extension.json), [`GEMINI.md`](GEMINI.md) | Gemini CLI extension manifest and its context file |
| [`.grok-plugin/`](.grok-plugin/) | Grok Build plugin manifest |
| [`plugins/dsh-blotato/`](plugins/dsh-blotato/) | DeepSeek Harness plugin, published to npm as `@blotato/dsh-blotato` |
| [`.devin-plugin/`](.devin-plugin/) | Devin plugin manifest |
| [`.antigravity-plugin/`](.antigravity-plugin/) | Antigravity plugin manifest and setup notes |
| [`mcp_config.json`](mcp_config.json) | MCP server config for Antigravity |
| [`orca-plugin.json`](orca-plugin.json) | Orca plugin manifest |
| [`skills/`](skills/) | Content skills for writing, grading, and scheduling posts |
| [`images/`](images/) | Blotato brand assets |

---

## Support and feedback

If you hit a bug or limitation, or have a suggestion:

* Check the [MCP FAQs](https://help.blotato.com/start-with-an-ai-agent/mcp/faqs) and the [Blotato help center](https://help.blotato.com).
* Email [support@blotato.com](mailto:support@blotato.com) for account, billing, or connection issues.
* Report security issues to [support@blotato.com](mailto:support@blotato.com). See [SECURITY.md](SECURITY.md).

---

## Disclaimer

MCP clients can perform actions on your connected social accounts with your existing permissions. Review posts, replies, and automations before confirming them, and check what was published.
