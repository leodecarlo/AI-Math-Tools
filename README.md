# AI Math Tools

**Helper Math Computing** and **Rev Math Computing** use the model and reasoning effort already selected in your chat. Independent agents inherit both settings. If you explicitly request a different model or reasoning effort for a task or reviewer, only the setting you specify changes.

## Skills

**Helper Math Computing** (`$helper-math-computing`) sets standards for proofs, research, algorithms, and scientific code. Its philosophy is to make assumptions and derivations checkable, preserve the problem as stated, and match verification to uncertainty. Code should be readable, maintainable, stable, and efficient. Convergence claims need justification. For hard or uncertain work, it delegates to independent agents. Routine work stays lighter.

**Rev Math Computing** (`$rev-math-computing`) keeps the current chat model as the Main agent and assigns two separate agents to computational checking and mathematical or implementation review. Proof reviews add a third agent for neuro-symbolic verification. Reviewers first work independently on a fixed proof or code version. They can ask for clarification. Unclear objections receive constructive question-and-answer exchanges. The Main agent resolves objections, repairs the proof or implementation, and requests fresh review of changed steps. Any additional review roles remain required.

In an app that uses `$` to invoke skills, try:

> `$helper-math-computing` Derive the weak form and list the boundary conditions.
>
> `$rev-math-computing` Review the derivation. Use high reasoning effort for the mathematical reviewer.

The first request inherits both session settings. The second keeps the session model for everyone and requests high reasoning effort only for the named reviewer.

The skill files are available to invited collaborators. The [Agensi storefront](https://www.agensi.io/creators/leonardo-de-carlo) distributes its own releases.

## Optional OpenAI plugins

- [Sol-Pro_Terra](plugins/sol-pro/) uses **Sol Pro** at maximum reasoning effort by default. To use **Terra** at high effort for one task, ask `@Sol-Pro_Terra` to use Terra. Add “disable API tools” for a text-only comparison.
- [Astra-API](plugins/astra-api/) uses **Astra** at maximum reasoning effort.

To use one during a review, name it in your request and specify its assignment. The main chat coordinates the review and forwards the relevant hypotheses, instructions and proof or code. Both plugins report response IDs and estimated model costs when available.

### Model updates

We update both plugins regularly. They typically use the latest compatible versions of Sol Pro, Terra, and Astra.

**You are responsible for updating your own installation.** Updates are not automatic. Get the latest plugin files from this repository and redeploy the corresponding [Sol-Pro_Terra server](sol-pro/server/) or [Astra-API server](astra-api/server/). Keep your existing connection settings.

## API tools and setup

Sol-Pro_Terra and Astra-API have the same default tools.

Web search, image generation, Code Interpreter, computer use, and apply patch are available by default; the chat handles computer and editing actions. File search needs searchable files. Skills supply instructions. Request hosted shell explicitly; it replaces Code Interpreter and can use native skills. MCP and tool search need separate connection setup.

Tool and container charges may be additional.

Sol-Pro_Terra is [MIT licensed](LICENSE).

### Connect your API key for Sol-Pro_Terra

Sol-Pro_Terra uses your own OpenAI API key and API billing.

1. Create a key on the [OpenAI API keys page](https://platform.openai.com/api-keys) and enable billing for its API project.
2. Save the key in a private text file on your computer, for example `sol-pro-key.txt`. The file should contain only the key and stay outside this repository.
3. Open this repository in Codex and send this request, replacing the placeholder with the full path to your file:

> Set up my copy of Sol-Pro_Terra using the OpenAI API key saved in `<full path to sol-pro-key.txt>`. Read the key without displaying it, configure Sol-Pro_Terra to use it, and verify the connection with a short API call. Keep the key out of GitHub.

Codex handles the setup and supplies the key as `OPENAI_API_KEY`, which Sol-Pro_Terra's code already reads. Sol-Pro_Terra does not automatically read your text file; Codex must complete the setup before you can use the plugin.

The test and later API calls are billed to the API project associated with your key.

### Set up Astra-API

Deploy your own private copy of the [server](astra-api/server/) and configure its OpenAI API key in the deployment's secret settings. Follow the [plugin setup guide](plugins/astra-api/) to connect your chat to it.
