import assert from "node:assert/strict";
import handler from "../worker/index.js";

async function rpc(method, params = {}, env = {}) {
  const request = new Request("https://example.test/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", "oai-authenticated-user-id": "test-user" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  const response = await handler.fetch(request, env);
  assert.equal(response.status, 200);
  return (await response.json()).result;
}

const versionedModel = /\b(?:gpt[- ]?\d|(?:sol(?: pro)?|terra|astra)[ -]v?\d+\.\d+)/i;
const originalFetch = globalThis.fetch;
let sent;
let overrideResponse = {};
const sol = "gpt-6.2-sol";
let previousModel = sol;
const sampleUsage = { input_tokens: 4, output_tokens: 6 };
let previousTools = [{ type: "code_interpreter" }];
let posts = 0;
globalThis.fetch = async (url, options) => {
  if (options.method === "GET") {
    assert.equal(url, "https://api.openai.com/v1/responses/resp_test12345678");
    return new Response(JSON.stringify({ id: "resp_test12345678", model: previousModel, tools: previousTools, usage: sampleUsage }), { status: 200 });
  }
  assert.equal(url, "https://api.openai.com/v1/responses");
  posts++;
  sent = JSON.parse(options.body);
  return new Response(JSON.stringify({
    id: "resp_test12345678",
    status: "completed",
    model: sent.model,
    output: [{ type: "message", content: [{ type: "output_text", text: "Checked result." }] }],
    usage: sampleUsage,
    ...overrideResponse,
  }), { status: 200, headers: { "content-type": "application/json", "x-request-id": "req_test123" } });
};
try {
  const home = await handler.fetch(new Request("https://example.test/"), {});
  const page = await home.text();
  assert.ok(page.includes("<h1>Sol-Pro_Terra</h1>"));
  assert.doesNotMatch(page, versionedModel);
  const discovery = await rpc("server/discover");
  assert.deepEqual(discovery.supportedVersions, ["2026-07-28"]);
  const listed = await rpc("tools/list");
  for (const tool of listed.tools) assert.doesNotMatch(tool.description, versionedModel);
  assert(listed.tools.some((tool) => tool.name === "sol_pro_start"));
  const capability = await rpc("tools/call", { name: "sol_pro_capabilities", arguments: {} });
  assert.equal(capability.structuredContent.model, sol);
  assert.equal(capability.structuredContent.api_key_configured, false);
  assert.equal(capability.structuredContent.execution_policy.default, "code_interpreter");
  const started = await rpc("tools/call", {
    name: "sol_pro_start",
    arguments: {
      prompt: "Check the identity",
      skills: [{ name: "general-math-helper", instructions: "State exact hypotheses." }],
      context: [{ label: "X plugin", content: "Relevant source result." }],
    },
  }, { OPENAI_API_KEY: "test-key" });
  assert.equal(started.structuredContent.response_id, "resp_test12345678");
  assert.equal(started.structuredContent.execution_mode, "code_interpreter");
  assert.equal(started.structuredContent.request_id, "req_test123");
  assert.equal(started.structuredContent.output_text, "Checked result.");
  assert.equal(started.structuredContent.pricing.estimated_model_usd, 0.000068);
  assert.equal(sent.model, sol);
  assert.deepEqual(sent.reasoning, { mode: "pro", effort: "max" });
  assert.equal(sent.store, true);
  assert(sent.tools.some((tool) => tool.type === "code_interpreter"));
  assert(!sent.tools.some((tool) => tool.type === "shell"));
  assert(sent.input.includes("State exact hypotheses."));
  assert(sent.input.includes("Relevant source result."));
  overrideResponse = {};
  const shellStarted = await rpc("tools/call", {
    name: "sol_pro_start",
    arguments: {
      prompt: "Use the requested shell",
      explicit_shell_request: "Please use hosted shell",
      api_skill_references: [{ skill_id: "skill_test", version: "1" }],
    },
  }, { OPENAI_API_KEY: "test-key" });
  assert(sent.tools.some((tool) => tool.type === "shell" && tool.environment.skills[0].skill_id === "skill_test"));
  assert(!sent.tools.some((tool) => tool.type === "code_interpreter"));
  assert.equal(shellStarted.structuredContent.execution_mode, "hosted_shell");
  assert.deepEqual(shellStarted.structuredContent.attached_api_skills, { count: 1, skill_ids: ["skill_test"] });
  assert(shellStarted.structuredContent.enabled_api_tools.includes("shell"));
  assert(!shellStarted.structuredContent.enabled_api_tools.includes("code_interpreter"));
  const shellTools = sent.tools;
  const beforeReject = posts;
  const badFiles = await rpc("tools/call", { name: "sol_pro_start", arguments: { prompt: "shell", explicit_shell_request: "use shell", code_file_ids: ["file_123"] } }, { OPENAI_API_KEY: "test-key" });
  assert.equal(badFiles.isError, true);
  assert.match(badFiles.content[0].text, /code_file_ids/);
  const badSkills = await rpc("tools/call", { name: "sol_pro_start", arguments: { prompt: "skills", api_skill_references: [{ skill_id: "skill_test" }] } }, { OPENAI_API_KEY: "test-key" });
  assert.equal(badSkills.isError, true);
  assert.equal(posts, beforeReject);
  previousTools = shellTools;
  const testEnv = { OPENAI_API_KEY: "test-key" };
  const responseId = "resp_test12345678";
  const getResponse = { name: "sol_pro_get", arguments: { response_id: responseId } };
  const stored = await rpc("tools/call", getResponse, testEnv);
  assert.equal(stored.structuredContent.model, previousModel);
  assert.equal(stored.structuredContent.pricing.estimated_model_usd, 0.000068);
  const followUp = {
    name: "sol_pro_continue",
    arguments: { response_id: responseId, outputs: [{ type: "computer_call_output", call_id: "call_123" }] },
  };
  const continuedShell = await rpc("tools/call", followUp, testEnv);
  assert.equal(sent.previous_response_id, responseId);
  assert.equal(sent.model, sol);
  assert.deepEqual(sent.reasoning, { mode: "pro", effort: "max" });
  assert.equal(continuedShell.structuredContent.execution_mode, "hosted_shell");
  assert(sent.tools.some((tool) => tool.type === "shell" && tool.environment.skills[0].skill_id === "skill_test"));
  assert(!sent.tools.some((tool) => tool.type === "code_interpreter"));
  previousModel = "unrelated-model";
  const beforeWrongModel = posts;
  for (const request of [getResponse, followUp]) {
    const wrongModel = await rpc("tools/call", request, testEnv);
    assert.equal(wrongModel.isError, true);
    assert.match(wrongModel.content[0].text, /model does not match/);
  }
  assert.equal(posts, beforeWrongModel);
  previousModel = sol;
  previousTools = [{ type: "code_interpreter" }];
  const badSwitch = await rpc("tools/call", { name: "sol_pro_continue", arguments: { response_id: "resp_test12345678", explicit_shell_request: "use shell", outputs: [{ type: "computer_call_output", call_id: "call_123" }] } }, { OPENAI_API_KEY: "test-key" });
  assert.equal(badSwitch.isError, true);
  previousTools = [];
  const unknownMode = await rpc("tools/call", { name: "sol_pro_continue", arguments: { response_id: "resp_test12345678", outputs: [{ type: "computer_call_output", call_id: "call_123" }] } }, { OPENAI_API_KEY: "test-key" });
  assert.equal(unknownMode.isError, true);
  previousTools = [{ type: "code_interpreter" }];
  await rpc("tools/call", {
    name: "sol_pro_start",
    arguments: { prompt: "Review supplied source", mcp_connections: ["reference_server"] },
  }, {
    OPENAI_API_KEY: "test-key",
    SOL_PRO_MCP_SERVERS_JSON: JSON.stringify({ reference_server: { server_url: "https://example.org/mcp", authorization: "Bearer test-remote-key" } }),
  });
  assert(sent.tools.some((tool) => tool.type === "mcp" && tool.server_label === "reference_server" && tool.require_approval === "always"));
  assert(sent.tools.some((tool) => tool.type === "tool_search"));
  assert(!JSON.stringify(shellStarted.structuredContent).includes("test-remote-key"));
  await rpc("tools/call", {
    name: "sol_pro_continue",
    arguments: {
      response_id: "resp_test12345678",
      outputs: [{ type: "mcp_approval_response", approval_request_id: "mcpr_test123", approve: true }],
    },
  }, { OPENAI_API_KEY: "test-key" });
  assert.equal(sent.input[0].approval_request_id, "mcpr_test123");
  assert.equal(sent.instructions.length > 0, true);
  previousTools = [{ type: "code_interpreter", container: { type: "auto", file_ids: ["file_previous"] } }];
  await rpc("tools/call", { name: "sol_pro_continue", arguments: { response_id: "resp_test12345678", outputs: [{ type: "computer_call_output", call_id: "call_123" }] } }, { OPENAI_API_KEY: "test-key" });
  assert.deepEqual(sent.tools.find((tool) => tool.type === "code_interpreter").container.file_ids, ["file_previous"]);
  overrideResponse = { output: ["shell_call", "computer_call", "apply_patch_call", "mcp_call", "mcp_approval_request", "tool_search_call"].map((type) => ({ type })) };
  const observed = await rpc("tools/call", { name: "sol_pro_start", arguments: { prompt: "Count observed calls" } }, { OPENAI_API_KEY: "test-key" });
  for (const key of ["shell_calls", "computer_calls", "apply_patch_calls", "mcp_calls", "mcp_approval_requests", "tool_search_calls"]) assert.equal(observed.structuredContent.observed_tool_usage[key], 1);
  assert.equal(observed.structuredContent.attached_api_skills.count, 0);

  overrideResponse = {};
  const mcpEnv = { OPENAI_API_KEY: "test-key", SOL_PRO_MCP_SERVERS_JSON: JSON.stringify({ reference_server: { server_url: "https://example.org/mcp", authorization: "Bearer test-remote-key" } }) };
  for (const mode of ["code_interpreter", "hosted_shell"]) {
    const result = await rpc("tools/call", { name: "sol_pro_start", arguments: { prompt: "Use retrieval and remote tools", vector_store_ids: ["vs_test"], mcp_connections: ["reference_server"], ...(mode === "hosted_shell" ? { explicit_shell_request: "Use hosted shell" } : { code_file_ids: ["file_test"] }) } }, mcpEnv);
    assert.equal(result.structuredContent.execution_mode, mode);
    assert(sent.tools.some((tool) => tool.type === "file_search" && tool.vector_store_ids[0] === "vs_test"));
    assert(sent.tools.some((tool) => tool.type === "mcp"));
    assert(sent.tools.some((tool) => tool.type === "tool_search"));
    assert(!JSON.stringify(result).includes("test-remote-key"));
    previousTools = sent.tools;
    const continued = await rpc("tools/call", { name: "sol_pro_continue", arguments: { response_id: "resp_test12345678", outputs: [{ type: "mcp_approval_response", approval_request_id: "mcpr_test", approve: true }] } }, mcpEnv);
    assert.equal(continued.structuredContent.execution_mode, mode);
    assert.equal(sent.model, sol);
    assert(sent.tools.some((tool) => tool.type === "file_search"));
    assert(sent.tools.some((tool) => tool.type === "mcp"));
    assert(!sent.tools.some((tool) => tool.type === (mode === "hosted_shell" ? "code_interpreter" : "shell")));
  }
  const beforeMissingMcp = posts;
  const badMcp = await rpc("tools/call", { name: "sol_pro_start", arguments: { prompt: "Missing MCP", mcp_connections: ["unknown"] } }, mcpEnv);
  assert.equal(badMcp.isError, true);
  assert.equal(posts, beforeMissingMcp);
  const terra = "gpt-6.1-terra";
  const startSchema = listed.tools.find((tool) => tool.name === "sol_pro_start").inputSchema;
  assert.deepEqual(startSchema.required, ["prompt"]);
  assert.deepEqual(startSchema.properties.model.enum, [sol, terra]);
  assert.equal(startSchema.properties.model.default, sol);
  assert.equal(startSchema.properties.tools_disabled.default, false);
  assert.deepEqual(capability.structuredContent.supported_models[1], { model: terra, reasoning: { effort: "high" } });
  const start = (options) => rpc("tools/call", {
    name: "sol_pro_start", arguments: { prompt: "Reply OK", ...options },
  }, testEnv);
  const noTools = await start({ model: terra, tools_disabled: true });
  assert.equal(sent.model, terra);
  assert.deepEqual(sent.reasoning, { effort: "high" });
  assert.deepEqual(sent.tools, []);
  assert.equal(noTools.structuredContent.execution_mode, "text_only");
  assert.deepEqual(noTools.structuredContent.enabled_api_tools, []);
  assert.equal(noTools.structuredContent.pricing.estimated_model_usd, 0.000034);
  const guard = posts;
  for (const bad of [{ model: "unrelated" }, { model: null }, { tools_disabled: "false" },
                     { tools_disabled: true, explicit_shell_request: "use shell" },
                     { tools_disabled: true, code_file_ids: ["file"] },
                     { tools_disabled: true, mcp_connections: ["other"] }]) {
    assert.equal((await start(bad)).isError, true);
  }
  assert.equal(posts, guard);
  previousModel = terra;
  previousTools = [];
  const textResult = await rpc("tools/call", getResponse, testEnv);
  assert.equal(textResult.structuredContent.execution_mode, "text_only");
  assert.deepEqual(textResult.structuredContent.reasoning, { effort: "high" });
  assert.equal((await rpc("tools/call", followUp, testEnv)).isError, true);
  assert.equal(posts, guard);
  await start({ model: terra });
  assert(sent.tools.some((tool) => tool.type === "code_interpreter"));
  previousTools = sent.tools;
  const followTerra = await rpc("tools/call", followUp, testEnv);
  assert.equal(followTerra.structuredContent.model, terra);
  assert.equal(sent.model, terra);
  assert.deepEqual(sent.reasoning, { effort: "high" });
  assert.equal(sent.previous_response_id, responseId);
  const beforeSwitch = posts;
  assert.equal((await rpc("tools/call", { ...followUp, arguments: { ...followUp.arguments, model: sol } }, testEnv)).isError, true);
  assert.equal(posts, beforeSwitch);
  overrideResponse = { usage: { input_tokens: 1000, output_tokens: 25, input_tokens_details: {
    cached_tokens: 100, cache_write_tokens: 500, cache_write_tokens_details: { ttl_12h_tokens: 200, ttl_30m_tokens: 300 },
  }}};
  assert.equal((await start({ model: terra })).structuredContent.pricing.estimated_model_usd, 0.001405);
  assert.equal((await start({})).structuredContent.pricing.estimated_model_usd, 0.00281);
  assert.equal(sent.model, sol);
  assert.deepEqual(sent.reasoning, { mode: "pro", effort: "max" });
  overrideResponse = { service_tier: "unsupported" };
  assert.equal((await start({ model: terra })).structuredContent.pricing.estimated_model_usd, null);
  overrideResponse = { model: sol };
  assert.equal((await start({ model: terra })).isError, true);
  console.log("Sol-Pro MCP smoke checks passed.");
} finally {
  globalThis.fetch = originalFetch;
}
