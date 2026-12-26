# Sol-Pro_Terra server

Sol-Pro_Terra uses **Sol Pro** at maximum reasoning effort by default. Choose **Terra** for high reasoning effort on a single request.

## Use Sol-Pro_Terra

Select `@Sol-Pro_Terra`, describe your task, and name any skills or sources you want included. Your chat passes the relevant instructions and material, coordinates the work, and returns the result with response IDs and estimated model costs.

## Select the model

Call `sol_pro_capabilities` to see which models your server supports. Use the following settings with `sol_pro_start`.

| Model | How to select it | Reasoning |
| --- | --- | --- |
| Sol Pro | Omit `model` | Pro mode, maximum effort |
| Terra | Set `model` to the Terra ID in `supported_models` | High effort, without Pro mode |

For a text-only run with either model, set `tools_disabled` to `true` and omit tool-specific options. For example, to try Terra in chat, ask `@Sol-Pro_Terra` to use Terra with API tools disabled and reply only with “OK”.

Check the returned model, effort and execution mode with `sol_pro_get`. Use `usage.total_tokens` for the total. Reasoning tokens are already part of output. The estimate uses the model's standard short-context [API rates](https://developers.openai.com/api/docs/pricing) and includes cache reads and writes when reported. Unsupported tiers or inputs over 272,000 tokens return an unavailable estimate.

Continuations preserve the model and effort. Start a new request to change models. A text-only result has no pending tool calls to continue.

## Available tools

Web search, image generation, Code Interpreter, computer use, and file editing (apply patch) are available by default. The calling chat carries out computer and file-editing actions and returns what happened.

File search needs files prepared for searching. Selected skill instructions can accompany any task. Skills loaded into hosted shell need an explicit shell request.

For hosted shell, say:

> Use Sol-Pro_Terra with hosted shell for this task.

Shell replaces Code Interpreter for that task, including follow-up steps. MCP connections are set up separately; tool search finds tools within the selected connections. Other chat plugins are not connected automatically: the chat can pass their relevant instructions and results.

## Set up your copy

Follow the [API key setup guide](../../README.md#connect-your-api-key-for-sol-pro_terra). This source is designed for private Sites hosting. A different host must authenticate users before allowing paid calls.

Keep your key in private runtime settings, outside source files, plugin packages, and chat. This repository provides source and a connection template; it does not provide a ready-to-use hosted service. Check the connection after setting up a new deployment.

## Update your copy

The server typically uses the latest compatible versions of Sol Pro and Terra. [Updates](../../README.md#model-updates) are not automatic. Update the plugin and redeploy the server with the latest code. Check the result with `sol_pro_capabilities`.

## Costs and checks

Sol-Pro_Terra reports estimated model costs and tool activity. Tool and container charges may be additional; your OpenAI Platform billing record gives the final charge. Checking an existing response again does not start another model call.

The included checks use simulated API responses and incur no model charges. They check the configuration and response handling; a new deployment still needs its own connection check.
