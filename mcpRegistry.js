const registry = {};

function registerTool(name, handler) {
    registry[name] = handler;
}

function getTool(name) {
    return registry[name];
}

module.exports = { registerTool, getTool };
