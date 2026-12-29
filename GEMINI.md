# Blotato

This extension connects Gemini CLI to Blotato's hosted MCP server at `https://mcp.blotato.com/mcp` and adds Blotato's content skills.

- The Blotato tools appear as `mcp_blotato_<tool>`, for example `mcp_blotato_blotato_list_accounts`. The skills refer to them by their short names (`blotato_list_accounts`).
- If a Blotato tool reports that it needs authentication, tell the user to run `/mcp auth blotato` and sign in to their Blotato account in the browser. Publishing needs a Blotato account (7-day free trial, then a paid plan) and at least one connected social account.
- Before you publish, schedule, reply to a comment, send a DM, or turn on an automation, show the user the exact content, destination and time, and wait for their yes. Scheduled posts and active automations run later without another prompt, and media generation can spend credits.
- A publish call returns a receipt, not proof the post is live. Check it with `blotato_get_post_status`.
- Setup and troubleshooting: https://help.blotato.com/start-with-an-ai-agent/mcp/setup. Support: support@blotato.com.
