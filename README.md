# OpenAI Math Tools

Two skills for mathematical work and two plugins for delegating proof and review tasks to GPT-6.2 Sol or GPT-6.2 Astra.

The GitHub source for **Helper Math Computing** and **Rev Math Computing** is available to my invited collaborators. The [Agensi storefront](https://www.agensi.io/creators/leonardo-de-carlo) publishes its own versions of both skills. The **Sol-Pro** and **Astra-Pro** plugin packages and their server source are publicly available in this repository.

## Why Sol 6.x for Sol-Pro?

I chose the Sol 6.x series for Sol-Pro because I’ve found it strong at both developing proofs and spotting errors in mathematical arguments. At standard speed, my credits go a long way in the desktop app. The API rates also make it affordable for me to work through long proofs, reviews and even long terminal-coding tasks. See the [desktop credit rates](https://learn.chatgpt.com/docs/pricing#token-rates) and [API pricing](https://developers.openai.com/api/docs/models/gpt-6.2-sol#pricing).

## Skills and plugins

**[Helper Math Computing](https://www.agensi.io/skills/general-math-helper)** sets standards for proofs, research, algorithms, and scientific code. Its philosophy is to make assumptions and derivations checkable, preserve the problem as stated, and match verification to uncertainty. Code should be readable, maintainable, stable, and efficient; convergence claims need justification. For hard or uncertain work, it delegates to independent agents. Routine work stays lighter.

**[Rev Math Computing](https://www.agensi.io/skills/sol-rev)** keeps the current chat model as the Main agent and assigns two separate agents to computational checking and mathematical or implementation review. Proof reviews add a third agent for neuro-symbolic verification. Reviewers first work independently on a fixed proof or code version. They can ask for clarification; unclear objections receive constructive question-and-answer exchanges. The Main agent resolves objections, repairs the proof or implementation, and requests fresh review of changed steps. Any additional review roles remain required.

Both skills use the session's active model and reasoning effort for delegated work. An explicit user request overrides the specified setting.

**[Sol-Pro](plugins/sol-pro/)** connects a chat to a service requesting GPT-6.2 Sol in Pro mode with max reasoning effort. Its philosophy is explicit delegation: pass the work and instructions, use tools when needed, and record the response IDs and estimated costs. The [server source](sol-pro/server/) shows how calls are made.

**[Astra-Pro](plugins/astra-pro/)** connects a chat to a service requesting GPT-6.2 Astra (`gpt-6.2-astra`) in Pro mode with `max` reasoning effort. Pass the research question, proof, or review brief along with the relevant instructions and sources. Astra-Pro uses tools when needed and reports response IDs and estimated model costs. The [server source](astra-pro/server/) includes the MCP worker and smoke checks.


### Use them together


You can ask your chat to use the skills while delegating a proof or review to Sol-Pro or Astra-Pro. For example:

> Use Helper Math Computing and Rev Math Computing, and delegate this proof or review to Sol-Pro. Coordinate the independent checks required by the skills.

Use `@Astra-Pro` in the same request to delegate to GPT-6.2 Astra.

Either plugin can use instructions from selected skills and plugins. The chat forwards those instructions, relevant references, exact hypotheses, proof version, and accessible sources along with the task. A proof already in the chat can be forwarded as text; a separate file is optional.

The chat coordinates the review roles required by the selected skills and reports the model and reasoning settings requested for each agent.

## API tools and setup

Sol-Pro and Astra-Pro have the same default tools.

Web search, image generation, Code Interpreter, computer use, and apply patch are available by default; the chat handles computer and editing actions. File search needs searchable files. Skills supply instructions. Request hosted shell explicitly; it replaces Code Interpreter and can use native skills. MCP and tool search need separate connection setup.

Both plugins report response IDs and estimated model costs when available. Tool and container charges may be additional.

Sol-Pro is [MIT licensed](LICENSE). The skill instructions are available through Agensi and in the private repository for collaborators.

### Connect your API key for Sol-Pro

Sol-Pro uses your own OpenAI API key and API billing.

1. Create a key on the [OpenAI API keys page](https://platform.openai.com/api-keys) and enable billing for its API project.
2. Save the key in a private text file on your computer, for example `sol-pro-key.txt`. The file should contain only the key and stay outside this repository.
3. Open this repository in Codex and send this request, replacing the placeholder with the full path to your file:

> Set up my copy of Sol-Pro using the OpenAI API key saved in `<full path to sol-pro-key.txt>`. Read the key without displaying it, configure Sol-Pro to use it, and verify the connection with a short API call. Keep the key out of GitHub.

Codex handles the setup and supplies the key as `OPENAI_API_KEY`, which Sol-Pro's code already reads. Sol-Pro does not automatically read your text file; Codex must complete the setup before you can use the plugin.

The test and later API calls are billed to the API project associated with your key.

### Set up Astra-Pro

Deploy your own private copy of the [server](astra-pro/server/) and configure its OpenAI API key in the deployment's secret settings. Follow the [plugin setup guide](plugins/astra-pro/) to connect your chat to it.

## Invoke skills and plugins in chat

Once installed, type `$` for a skill or `@` for a plugin, then select its name from the suggestions:

| Type | Examples |
| --- | --- |
| Skill | `$helper-math-computing`, `$rev-math-computing` |
| Plugin | `@Sol-Pro`, `@Astra-Pro` |

Add your request after selecting them. You can combine skills and plugins in the same message:

> `$helper-math-computing $rev-math-computing @Sol-Pro` Use these skills and delegate the following proof or review to Sol-Pro: …

## Future Sol 6.x releases

When you upgrade Sol-Pro to a newer Sol 6.x model, update its server's model ID and redeploy the server.
