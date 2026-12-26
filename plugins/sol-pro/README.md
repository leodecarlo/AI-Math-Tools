# Sol-Pro_Terra plugin

This portable package connects your chat to your own Sol-Pro_Terra service. For everyday use, select `@Sol-Pro_Terra` and describe the work. See the [main guide](../../README.md) for setup, available tools, and examples.

**Sol Pro** runs at maximum reasoning effort by default. You can choose **Terra** at high effort for a single task. For a text-only trial, try this request.

> `@Sol-Pro_Terra` Use Terra with API tools disabled. Check the following proof.

See the [server guide](../../sol-pro/server/#select-the-model) for the corresponding `sol_pro_start` settings. Use `sol_pro_get` to retrieve usage and the cost estimate.

Ask explicitly for hosted shell when needed. It replaces Code Interpreter for that task. MCP connections need separate setup.

## Set up your copy

1. Set up your private service from the [server source](../../sol-pro/server/).
2. Replace the example connection address in `mcp.json` with your service address and configure authentication.
3. Install the configured package. If you use Sites, let Sites create the connected plugin.

Check the connection after deployment. The public package includes cost reporting and contains no private service address or credentials.

## Updates

The plugin typically uses the latest compatible versions of Sol Pro and Terra. [Updates](../../README.md#model-updates) are not automatic. Update your copy of the plugin and redeploy the [server](../../sol-pro/server/) to use the new models. Keep your existing connection settings.
