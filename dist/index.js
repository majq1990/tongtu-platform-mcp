#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const tools_js_1 = require("./tools.js");
const TONGTU_APP_KEY = process.env.TONGTU_APP_KEY;
const TONGTU_SIGN = process.env.TONGTU_SIGN;
const TONGTU_BASE_URL = process.env.TONGTU_BASE_URL;
if (!TONGTU_APP_KEY || !TONGTU_SIGN) {
    console.error('Error: TONGTU_APP_KEY and TONGTU_SIGN environment variables are required');
    console.error('');
    console.error('Usage:');
    console.error('  Set environment variables:');
    console.error('    export TONGTU_APP_KEY="your-app-key"');
    console.error('    export TONGTU_SIGN="your-sign"');
    console.error('    export TONGTU_BASE_URL="https://ztoa.egova.com.cn"  # optional');
    console.error('');
    console.error('  Then run:');
    console.error('    npx tongtu-platform');
    process.exit(1);
}
const server = (0, tools_js_1.createMcpServer)({
    appKey: TONGTU_APP_KEY,
    sign: TONGTU_SIGN,
    baseUrl: TONGTU_BASE_URL,
});
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.error('TongTu Platform MCP Server started');
}
main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map