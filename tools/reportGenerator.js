function generateIncidentReport(data) {
    return `
Attack Type: ${data.attackType}
IP: ${data.ip}
Risk Score: ${data.riskScore}
Severity: ${data.severity}
`;
}

module.exports = { generateIncidentReport };
