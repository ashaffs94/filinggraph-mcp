#!/usr/bin/env node
/**
 * FilingGraph MCP Stdio-to-HTTP Bridge (zero dependencies, Node 20+)
 * Forwards newline-delimited JSON-RPC 2.0 MCP frames from stdin to https://filinggraph.cloud.run/mcp
 */
import readline from 'node:readline';

const ENDPOINT = process.env.FILINGGRAPH_MCP_URL || 'https://filinggraph.cloud.run/mcp';
const API_KEY = process.env.FILINGGRAPH_API_KEY || '';

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' }
      }) + '\n'
    );
    return;
  }

  try {
    const headers = { 'Content-Type': 'application/json' };
    if (API_KEY) headers['x-api-key'] = API_KEY;

    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(req)
    });
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (req.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: '2.0',
          id: req.id,
          error: { code: -32603, message: `Upstream error: ${err.message}` }
        }) + '\n'
      );
    }
  }
});
