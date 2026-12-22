# Astra-API server

Astra-API exposes MCP tools for research, proofs, and reviews with GPT-6.3 Astra at `max` reasoning effort.

The [Responses API](https://developers.openai.com/api/docs/models/gpt-6.3-astra) receives `gpt-6.3-astra` with `reasoning: {"effort":"max"}`. The existing `astra_pro_*` tool IDs and configuration names remain compatible with installed connections. Start a new request for work begun on an older model.

## Deploy your copy

Create a private Site with this server source. Set `OPENAI_API_KEY` in the Site's private runtime settings and build the worker with `node scripts/build.mjs`. The build contains the server module and the Sites hosting manifest. Publish the Site privately, then follow the [plugin setup](../../plugins/astra-pro/README.md) to connect to its MCP endpoint.

Sites authenticates access to its private endpoint. If you deploy to a different host, configure an authenticated gateway before forwarding MCP requests to the worker. Keep the API key in your deployment's secret settings.

## Delegate work

Select `@Astra-API` and include the task, relevant instructions, and sources. The chat can pass selected skills and relevant results from other plugins. Astra-API reports the response ID, status, available estimated model costs, and observed tool activity.

The default tools include web search, Code Interpreter, image generation, computer use, and apply patch. The calling chat carries out computer and patch actions and sends back their results. File search requires vector stores. An explicit hosted-shell request replaces Code Interpreter, and continuations preserve the original execution mode.

Set `ASTRA_PRO_MCP_SERVERS_JSON` in private runtime settings only if your deployment needs additional MCP connections. Configure the connection endpoint and credentials there. Remote tool calls require approval.

## Check the build

Run `node scripts/validate-artifact.mjs` after building. Run `node scripts/smoke.mjs` to check the MCP protocol, model settings, tool selection, continuations, and cost reporting against simulated responses.
