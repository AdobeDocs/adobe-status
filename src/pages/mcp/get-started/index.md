---
title: Get Started - Adobe Status MCP Server
description: How to connect an MCP client to the Adobe Status MCP server
---

# Get Started with the Adobe Status MCP Server

Adobe hosts and manages the Adobe Status MCP server for you — there's nothing to install or run. Point any MCP-compatible client at the server below and start querying Adobe Status data.

* **URL:** `https://statusmcp.adobe.io/mcp/`
* **Transport:** streamable-http

## Connect your client

**Claude:**

In [claude.ai](https://claude.ai) or Claude Desktop, go to **Settings > Connectors > Add custom connector** and enter the URL above.

**Cursor:**

Add to your MCP configuration:

```json
{
  "statusmcp": {
    "url": "https://statusmcp.adobe.io/mcp/",
    "transport": "streamable-http"
  }
}
```

**Other MCP clients:**

Most current MCP clients (e.g. VS Code, Windsurf) support remote servers the same way — a URL plus a `streamable-http` (sometimes called "HTTP" or "SSE") transport. Check your client's documentation for the exact configuration syntax.

**Clients that only support local (stdio) servers:**

Some older or stdio-only clients can't call a remote URL directly. In that case, use a stdio-to-HTTP bridge such as the [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) proxy:

```json
{
  "statusmcp": {
    "command": "npx",
    "args": ["-y", "mcp-remote", "https://statusmcp.adobe.io/mcp/"]
  }
}
```

## Explore the tools

To try tools directly without wiring up a client, point [MCP Inspector](https://github.com/modelcontextprotocol/inspector) at the hosted server:

```bash
npx @modelcontextprotocol/inspector
```

Then connect it to `https://statusmcp.adobe.io/mcp/` using the streamable-http transport.

See [Tools Reference](/adobe-status/mcp/tools/) for the full list of tools and parameters.
