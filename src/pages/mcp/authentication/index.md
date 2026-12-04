---
title: Authentication - Adobe Status MCP Server
description: How the Adobe Status MCP server authenticates subscription tool calls
---

# Authentication

Most tools ([get_events](/adobe-status/mcp/tools/#get_events), [get_services_info](/adobe-status/mcp/tools/#get_services_info), [get_status_summary](/adobe-status/mcp/tools/#get_status_summary)) return public Adobe Status data and require no credentials.

The three subscription tools — [get_subscriptions](/adobe-status/mcp/tools/#get_subscriptions), [create_subscription](/adobe-status/mcp/tools/#create_subscription), and [delete_subscription](/adobe-status/mcp/tools/#delete_subscription) — act on your behalf, so each call must carry your Adobe IMS access token.

## Getting a token

See [User Authentication](https://developer.adobe.com/developer-console/docs/guides/authentication/UserAuthentication/implementation) for how to obtain a user-level (three-legged) IMS access token.

## Supplying the token

If your MCP client connects directly to `https://statusmcp.adobe.io/mcp/`, it sends your token as an `Authorization: Bearer <token>` header on each request — check your client's documentation for where to configure this.

If you're using a stdio-to-HTTP bridge such as `mcp-remote` (see [Get Started](/adobe-status/mcp/get-started/)), pass the header through the bridge, for example:

```json
{
  "statusmcp": {
    "command": "npx",
    "args": [
      "-y", "mcp-remote", "https://statusmcp.adobe.io/mcp/",
      "--header", "Authorization: Bearer ${IMS_ACCESS_TOKEN}"
    ]
  }
}
```

If no token is supplied, the subscription tools return a JSON error:

```json
{
  "error": "No IMS token available. HTTP: send Authorization: Bearer <token>. STDIO: set IMS_ACCESS_TOKEN env var."
}
```

## Subscription API

Behind the scenes, the subscription tools call Adobe's live subscription REST API with your IMS access token. That API is "replace-all," so `create_subscription` and `delete_subscription` do a read-merge-write (or read-filter-write) under the hood rather than a simple PATCH — your existing subscriptions are never lost.
