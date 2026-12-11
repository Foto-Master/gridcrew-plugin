# GridCrew MCP Plugin

Official multi-platform MCP plugin for **[GridCrew](https://gridcrew.ai)** — collaborative work boards, typed rows, subitems, and discussions for teams.

Works with **ChatGPT**, **Claude**, **Google Antigravity**, **Grok**, and any MCP-compatible client via the remote Streamable HTTP server at **`https://gridcrew.ai/mcp`** using OAuth 2.1 with S256 PKCE and Dynamic Client Registration (DCR).

## What You Can Do

- **Read access:** Check connection context, search and list accessible boards, inspect column schemas/status options/groups, search items and subitems, read exact decimal/date/status/owner/multi-select cells, and browse item updates and replies.
- **Edit access (opt-in during OAuth consent):** Create items and subitems, update typed cells with optimistic version locking (`baseVersion`), and post updates or replies with idempotent `requestId` protection.
- **Permission-respecting:** Every request enforces your current GridCrew organization membership and board-level permissions, including private boards. Revoke access anytime at **[gridcrew.ai/oauth/connections](https://gridcrew.ai/oauth/connections)**.

## Installation

### Google Antigravity

Install from the Antigravity Marketplace or directly via CLI:

```bash
agy plugin install https://github.com/Foto-Master/gridcrew-plugin
```

Or add the remote MCP server directly to your `mcp_config.json`:

```json
{
  "mcpServers": {
    "gridcrew": {
      "url": "https://gridcrew.ai/mcp"
    }
  }
}
```

### ChatGPT

1. Search for **GridCrew** in the ChatGPT Plugins / Apps directory (or open **Plugins → Add custom MCP server**).
2. Use server URL `https://gridcrew.ai/mcp` with OAuth authentication and automatic registration.
3. Sign in to GridCrew, select your organization, and choose read-only or editing access.

### Claude (Web, Desktop, Claude Code)

1. Search for **GridCrew** in the Claude Connectors / Plugins directory (or open **Customize → Connectors → Add custom connector**).
2. Enter `https://gridcrew.ai/mcp`, choose automatic OAuth registration, and click **Connect**.
3. Sign in to GridCrew and select your workspace and permission level.

### Grok

1. Search for **GridCrew** in the Grok Marketplace (or open **[grok.com/connectors](https://grok.com/connectors) → New Connector → Custom**).
2. Enter `https://gridcrew.ai/mcp` and complete GridCrew OAuth sign-in.

## Security & Privacy

- OAuth 2.1 Authorization Code flow with required `S256` PKCE, rotating refresh tokens, and reuse detection.
- Assistant credentials are isolated opaque tokens—they cannot access Supabase Auth, Data API, or Storage directly.
- [Privacy Policy](https://gridcrew.ai/privacy) · [Terms of Service](https://gridcrew.ai/terms) · [Security](https://gridcrew.ai/security) · [API & MCP Reference](https://gridcrew.ai/api#mcp) · [Support](https://gridcrew.ai/support)

## Packaging for OpenAI ChatGPT Directory

To build the strictly validated OpenAI Agent Plugins 1.0 `.zip` archive (`dist/gridcrew-chatgpt-plugin.zip`):

```bash
node scripts/build-chatgpt-zip.mjs
```

## License

MIT — © Foto Master LLC.
