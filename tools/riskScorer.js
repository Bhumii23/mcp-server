function calculateRiskScore(maliciousScore, failedLogins, sensitive) {
    let score = maliciousScore * 0.4 + failedLogins * 0.2;
    if (sensitive) score += 20;

    return {
        riskScore: Math.round(score),
        severity: score > 70 ? "High" : score > 40 ? "Medium" : "Low"
    };
}

module.exports = { calculateRiskScore };
