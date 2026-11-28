# Astra-Pro server

Astra-Pro exposes MCP tools for research, proofs, and reviews with GPT-6.2 Astra in Pro mode at `max` reasoning effort.

## Deploy your copy

Create a private Site with this server source. Set `OPENAI_API_KEY` in the Site's private runtime settings and build the worker with `node scripts/build.mjs`. The build contains the server module and the Sites hosting manifest. Publish the Site privately, then follow the [plugin setup](../../plugins/astra-pro/README.md) to connect to its MCP endpoint.

Sites authenticates access to its private endpoint. If you deploy to a different host, configure an authenticated gateway before forwarding MCP requests to the worker. Keep the API key in your deployment's secret settings.

## Delegate work

Select `@Astra-Pro` and include the task, relevant instructions, and sources. The chat can pass selected skills and relevant results from other plugins. Astra-Pro reports the response ID, status, available estimated model costs, and observed tool activity.

The default tools include web search, Code Interpreter, image generation, computer use, and apply patch. The calling chat carries out computer and patch actions and sends back their results. File search requires vector stores. An explicit hosted-shell request replaces Code Interpreter, and continuations preserve the original execution mode.

Set `ASTRA_PRO_MCP_SERVERS_JSON` in private runtime settings only if your deployment needs additional MCP connections. Configure the connection endpoint and credentials there. Remote tool calls require approval.

## Check the build

Run `node scripts/validate-artifact.mjs` after building. Run `node scripts/smoke.mjs` to check the MCP protocol, model settings, tool selection, continuations, and cost reporting against simulated responses.
