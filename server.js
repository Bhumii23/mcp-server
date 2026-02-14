require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { registerTool } = require("./mcpRegistry");

// MCP TOOLS
const { parseLogs } = require("./tools/logParser");
const { lookupIpReputation } = require("./tools/ipLookup");
const { detectAttackPattern } = require("./tools/patternDetector");
const { calculateRiskScore } = require("./tools/riskScorer");
const { generateIncidentReport } = require("./tools/reportGenerator");

// 🧠 MCP AGENT (Dynamic Tool Calling)
const { runAgent } = require("./mcpAgent");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   REGISTER MCP TOOLS
========================= */

registerTool("parse_logs", parseLogs);
registerTool("lookup_ip_reputation", lookupIpReputation);
registerTool("detect_attack_pattern", detectAttackPattern);
registerTool("calculate_risk_score", calculateRiskScore);
registerTool("generate_incident_report", generateIncidentReport);

/* =========================
   MCP ANALYZE ROUTE
========================= */

app.post("/analyze", async (req, res) => {
  try {
    const rawLogs = req.body?.rawLogs;

    if (!rawLogs) {
      return res.status(400).json({
        error: "Please send rawLogs in JSON body",
      });
    }

    // 🔥 Dynamic MCP Agent Execution
    const aiResult = await runAgent(rawLogs);

    res.json({
      aiResult,
    });

  } catch (err) {
    console.error("Agent Error:", err);
    res.status(500).json({
      error: "Agent execution failed",
    });
  }
});

/* =========================
   HEALTH CHECK ROUTE
========================= */

app.get("/", (req, res) => {
  res.send("🚀 Sentinel MCP Agent running with Ollama");
});

/* =========================
   START SERVER
========================= */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 MCP Server running on http://localhost:${PORT}`);
});
