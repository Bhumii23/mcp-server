function lookupIpReputation(ip) {
    return {
        ip,
        maliciousScore: Math.floor(Math.random() * 90),
        country: "Unknown"
    };
}

module.exports = { lookupIpReputation };
