function detectAttackPattern(failedLoginCount) {
    if (failedLoginCount > 10) {
        return { attackType: "Brute Force", confidence: 0.9 };
    }
    return { attackType: "Suspicious Activity", confidence: 0.6 };
}

module.exports = { detectAttackPattern };
