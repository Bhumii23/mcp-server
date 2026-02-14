const { askOllama } = require("./ollama");
const { getTool } = require("./mcpRegistry");

async function runAgent(rawLogs) {

  let messages = [
    {
      role: "system",
      content:
        "You are a cybersecurity MCP agent. You can call tools using format: TOOL:tool_name(JSON). Available tools: parse_logs, lookup_ip_reputation, detect_attack_pattern, calculate_risk_score, generate_incident_report.",
    },
    {
      role: "user",
      content: rawLogs,
    },
  ];

  for (let i = 0; i < 5; i++) {

    const aiMessage = await askOllama(messages);
    const content = aiMessage.content;

    // 🔥 Detect tool call pattern
    const toolMatch = content.match(/TOOL:(\w+)\((.*)\)/);

    if (!toolMatch) {
      return content; // Final answer
    }

    const toolName = toolMatch[1];
    const args = JSON.parse(toolMatch[2]);

    const tool = getTool(toolName);

    if (!tool) {
      return `Unknown tool: ${toolName}`;
    }

    const result = tool(...Object.values(args));

    messages.push({
      role: "assistant",
      content,
    });

    messages.push({
      role: "user",
      content: `TOOL_RESULT:${JSON.stringify(result)}`,
    });
  }

  return "Agent stopped after max steps.";
}

module.exports = { runAgent };
