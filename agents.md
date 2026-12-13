# Start here for MCP clients and agents

CivicDataForge connects agents to published public records for permits, inspections, licenses, and registries. Start with the hosted MCP endpoint.

```text
https://civicdataforge.steellantern.com/mcp
```

Use Streamable HTTP. Run `initialize`, then `tools/list` to get the current tool names and input schemas. Both requests work without a key.

## Choose the first request

| Job | Start here |
| --- | --- |
| Check one address against its city's published short-term rental permit list | Call `civicdataforge_free_permit_check` on the hosted MCP server. This tool works without a key. |
| Validate a paid evidence request before buying | Use the [no-charge request check](https://civicdataforge.steellantern.com/connect-agent#try-request) or the [API walkthrough](guides/first-request.md). A quote checks the input and shows purchase options. |
| Find an Apify tool for a particular job | Read the [JSON catalog](guides/apify-agent-catalog.json), then fetch the Actor's current input schema and price from [Apify MCP](https://docs.apify.com/agents/quickstart). Use the exact Actor identifier. |
| Connect a client that only supports stdio | Use the [public Node connector](README.md#run-the-installable-stdio-gateway). Give it the caller's own Apify token for Actor runs. |

## First free permit check

In an MCP client, call `civicdataforge_free_permit_check` with these arguments. The sample is a public Orlando address.

```json
{
  "lines": [
    { "city": "Orlando", "address": "400 S Orange Ave" }
  ]
}
```

Keep the issuing source link, matched address if available, check date, and coverage limits with the result. A missing match reports what the searched list returned. It does not establish that a permit is missing or required.

For any paid route, read the current price and get the caller's authorization for the scope and cost before running it. Use one credential type on the hosted endpoint. Keep credentials in the client's secret configuration.

The hosted service runs the data collection and fulfillment. This public repository provides connection instructions, schemas, and the Node connector.
