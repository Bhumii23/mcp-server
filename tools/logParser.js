function parseLogs(rawLogs) {
    const ips = rawLogs.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || [];
    const failed = (rawLogs.match(/401/g) || []).length;

    return {
        suspiciousIps: [...new Set(ips)],
        failedLoginCount: failed,
        sensitiveEndpoints: rawLogs.includes("/admin") ? ["/admin"] : []
    };
}

module.exports = { parseLogs };
