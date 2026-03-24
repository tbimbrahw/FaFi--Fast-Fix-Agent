#!/usr/bin/env node
/**
 * Production server - runs FaFi web UI only.
 * Use: node server.js
 * Env: PORT (default 8080), OPENROUTER_API_KEY (required for AI)
 */
import { startWebUi } from "./src/web.js";

startWebUi();
