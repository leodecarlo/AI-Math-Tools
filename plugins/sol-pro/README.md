# Sol-Pro_Terra plugin

This portable package connects your chat to your own Sol-Pro_Terra service. For everyday use, select `@Sol-Pro_Terra` and describe the work. See the [main guide](../../README.md) for setup, available tools, and examples.

Sol is the default. To run a text-only trial, ask `@Sol-Pro_Terra` to use Terra 6.1 at high effort with API tools disabled. The corresponding `sol_pro_start` arguments are `model: "gpt-6.1-terra"` and `tools_disabled: true`. Omit both to use GPT-6.2 Sol Pro at maximum effort with its usual tools. Use `sol_pro_get` to retrieve usage and the cost estimate.

Ask explicitly for hosted shell when needed; it replaces Code Interpreter for that task. MCP connections need separate setup.

To prepare your copy:

1. Set up your private service from the [server source](../../sol-pro/server/).
2. Replace the example connection address in `mcp.json` with your service address and configure authentication.
3. Install the configured package. If you use Sites, let Sites create the connected plugin.

The package includes cost reporting. A new deployment still needs its connection checked; this public copy contains no private service address or credentials.
