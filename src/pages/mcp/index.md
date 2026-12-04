---
title: MCP Server - Adobe Status API
description: Overview of the Adobe Status MCP server
---

<Hero slots="heading, text"/>

# Adobe Status MCP Server

Query and act on Adobe Status data<br/>conversationally, using the [Model Context Protocol](https://modelcontextprotocol.io).

<Resources slots="heading, links"/>

#### Resources

* [Get Started](/adobe-status/mcp/get-started/)
* [Tools Reference](/adobe-status/mcp/tools/)
* [Authentication](/adobe-status/mcp/authentication/)

## Overview

Adobe Status MCP server exposes Adobe Status data — incidents and maintenance, services registry, and user subscriptions — as MCP tools, so an LLM client like Claude Desktop, Cursor, or a Slack bot can query and act on Adobe Status data.

Adobe Status MCP server uses the same data that powers status.adobe.com and the Adobe Status API, and makes it available as callable tools instead of REST endpoints.

Adobe hosts and manages the server for you at `https://statusmcp.adobe.io/mcp/` — there's nothing to install or run yourself.

See [Get Started](/adobe-status/mcp/get-started/) for how to connect your MCP client, [Tools Reference](/adobe-status/mcp/tools/) for the full list of tools and parameters, and [Authentication](/adobe-status/mcp/authentication/) for how the subscription tools authenticate.

<div style={{ height: '24px' }} />
