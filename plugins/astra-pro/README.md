# Astra-API plugin

This portable package connects your chat to your own Astra-API service. The service requests GPT-6.3 Astra with `max` reasoning effort. Select `@Astra-API` and include the research task, proof, or review brief along with the sources and skills you want it to use.

1. Deploy the [Astra-API server](../../astra-pro/server/) as a private Site, or configure another host to authenticate MCP requests.
2. Replace the example address in [mcp.json](mcp.json) with your server's MCP endpoint and complete its authentication flow.
3. Install the configured package. On Sites, you can also use the connected plugin Sites creates when you publish your private deployment.

The package includes the cost-reporting skill from the installed Astra-API release. See the [main guide](../../README.md) for the available tools and examples.
