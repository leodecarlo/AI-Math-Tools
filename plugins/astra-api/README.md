# Astra-API plugin

This portable package connects your chat to your own Astra-API service. It uses **Astra** at maximum reasoning effort. Select `@Astra-API` and include the research task, proof, or review brief along with the sources and skills you want it to use.

## Set up your copy

1. Deploy the [Astra-API server](../../astra-api/server/) as a private Site, or configure another host to authenticate MCP requests.
2. Replace the example address in [mcp.json](mcp.json) with your server's MCP endpoint and complete its authentication flow.
3. Install the configured package. On Sites, you can also use the connected plugin Sites creates when you publish your private deployment.

The cost-reporting skill reports estimated model charges for each response. See the [main guide](../../README.md) for the available tools and examples.

## Updates

The plugin typically uses the latest compatible version of Astra. [Updates](../../README.md#model-updates) are not automatic. Update your copy of the plugin and redeploy the [server](../../astra-api/server/) to use the new model. Keep your existing connection settings.
