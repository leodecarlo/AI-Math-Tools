# Sol-Pro_Terra server

Sol-Pro_Terra defaults to GPT-6.2 Sol in Pro mode with maximum reasoning effort. Select GPT-6.1 Terra for high reasoning effort on a single request.

## Use Sol-Pro_Terra

Select `@Sol-Pro_Terra`, describe your task, and name any skills or sources you want included. Your chat passes the relevant instructions and material, coordinates the work, and returns the result with response IDs and estimated model costs.

## Select the model

`sol_pro_start` accepts the following optional settings.

| Argument | Behavior |
| --- | --- |
| `model: "gpt-6.2-sol"` | Default, Pro mode with maximum effort |
| `model: "gpt-6.1-terra"` | High effort, without Pro mode |
| `tools_disabled: true` | Text only, no API tools or tool-specific options |

For a controlled text-only run, pass these arguments to `sol_pro_start`.

```json
{"prompt":"Return only OK.","model":"gpt-6.1-terra","tools_disabled":true}
```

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

## Costs and checks

Sol-Pro_Terra reports estimated model costs and tool activity. Tool and container charges may be additional; your OpenAI Platform billing record gives the final charge. Checking an existing response again does not start another model call.

The included checks use simulated API responses and incur no model charges. They check the configuration and response handling; a new deployment still needs its own connection check.
