# Discover government-record tools before authorizing a billable run

CivicDataForge's public remote MCP discovery does not require a credential. Execution requires the credential for the chosen route: an issued CivicDataForge key for the bounded first-party evidence gateway, or the caller's own Apify token for direct Actor and run-management access. Keep discovery, authorization, execution and billing separate.

## Enumerate the current schema

Connect your Streamable HTTP MCP client to `https://civicdataforge.steellantern.com/mcp`. Initialize and list tools without attaching a credential. Read the returned input schema rather than guessing parameters from the product name. For the full direct Apify portfolio, use the [current machine-readable catalog](apify-agent-catalog.json) or the [preflight guide](apify-agent-catalog.md). The hosted CivicDataForge gateway and direct Apify MCP are different paths; a discovered tool is not proof a caller's token can execute it.

## Choose one supported job

For a property query, select a jurisdiction the corresponding Actor actually supports. For an exact company lookup, use the required identifier and country-specific source. A product covering one registry cannot establish worldwide coverage.

Choose the commercial route before execution:

- **First-party gateway:** follow the [canonical agent connection guide](https://civicdataforge.steellantern.com/connect-agent) and its current authentication instructions. Preserve the idempotency key where the endpoint specifies it. This is not general access to the seller's Apify account.
- **Direct Apify MCP:** inspect the Actor's current Store price, source notes, input and output schemas. Use your own Apify connection or pass your Apify token as `Authorization: Bearer …` to `mcp.apify.com`. `X-Apify-Token` is for the CivicDataForge relay where documented, not the direct Apify MCP connection.

Do not send both credential types in one request or substitute one for the other. Never put credentials in a URL, source repository, public issue or support message. Inspect the current offer before granting payment authority; a successful discovery request is not a purchase.

## Preserve the receipt, not just the answer

Retain the run ID, dataset reference, source URL, source scope and timestamps. A lookup with no match can mean a supported negative search; it can also mean source unavailability, a mismatched identifier or an unsupported geography. Inspect explicit status fields before interpreting absence.

For production jobs, impose buyer-side time and spend limits and handle failed or timed-out runs without starting unlimited replacements. This tutorial makes no billable call. Public discovery and Store presence are not customer, payment or delivery evidence.

Start with the [gateway installation guide](../README.md) and [current product catalog](https://civicdataforge.steellantern.com/government-data-api). For a scoped integration question, contact civicdataforgehq@gmail.com without sending credentials or sensitive subject data.
