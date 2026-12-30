# Blotato for Antigravity

Draft and schedule social media posts, manage comments and DMs, set up comment-to-DM automations, and review post analytics from Antigravity.

The plugin adds Blotato's hosted MCP server (`https://mcp.blotato.com/mcp`) and Blotato's content skills.

## Before you start

* A Blotato account. API and MCP access are included in the 7-day free trial and on every paid plan. See [pricing](https://www.blotato.com/pricing).
* At least one social account connected in [Accounts](https://my.blotato.com/accounts).

## Install

In Antigravity CLI:

```bash
agy plugin install https://github.com/blotato/blotato-mcp
```

## Sign in

Sign in with your Blotato account. No API key is needed.

* **Antigravity CLI:** run `/mcp`, select **blotato** (listed as `blotato_blotato`), press Enter, choose **Authenticate**, approve access in the browser, then paste the authorization code into the terminal.
* **Antigravity App:** open **Plugins > Installed > Blotato**, choose the **Accounts** tab and click **Sign in**. Approve access in the browser, copy the authorization code, paste it into **Paste code** and click **Submit**.
* **Antigravity IDE:** it uses the same sign-in, so sign in from the App or the CLI first.

Then ask: "List my connected Blotato accounts". A list of accounts, or an empty list, means the connection works.

## Skills

| Skill | What it does |
| --- | --- |
| `content-coach` | Takes you from "I don't know what to post" to a scheduled post |
| `brand-brief` | Saves your brand, audience and voice to `brand-brief.md` |
| `viral-hooks` | Picks a proven hook for your topic |
| `post-writer` | Writes a post for one platform |
| `post-grader` | Scores a post before you publish it |
| `repurpose` | Turns long content into a week of posts |
| `post-scheduler` | Schedules an approved post |
| `automate-instagram`, `automate-facebook`, `automate-youtube`, `automate-linkedin`, `automate-twitter` | Walks you through your first post and automation on that platform |

## Example prompts

* "Write a LinkedIn post from my notes and schedule it for tomorrow at 10am."
* "What goes out next week? Move Thursday's post to Friday."
* "Which of my posts from the last 30 days performed best?"
* "When someone comments LINK on my latest Instagram post, send them a DM with this link."

## Privacy and safety

Antigravity sends tool inputs to `https://mcp.blotato.com/mcp` and receives results that can include account details, analytics, comments and private messages. Publishing, replies and DM automations reach real people, and scheduled posts and enabled automations may run later. Review each action before you approve it. Media generation can spend credits.

The plugin runs no local server, hooks or background process.

[Privacy policy](https://www.blotato.com/privacy-policy) · [Terms of service](https://www.blotato.com/terms-of-service)

## Support

[support@blotato.com](mailto:support@blotato.com) · [Help center](https://help.blotato.com)
