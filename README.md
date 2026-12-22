# FilingGraph MCP — Normalized SEC EDGAR & XBRL Financials

[![Live API](https://img.shields.io/badge/API-Live-brightgreen)](https://filinggraph.cloud.run)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%26%20Stdio-blue)](https://filinggraph.cloud.run/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**FilingGraph** gives AI agents, quantitative scripts, and FinTech apps clean, schema-validated **SEC EDGAR** filings (`10-K`, `10-Q`, `8-K`, `Form 4`) and normalized **XBRL financial statements** (Revenue, Net Income, Diluted EPS, Cash, Total Assets, Long-Term Debt, Operating Cash Flow, Stockholders' Equity) over **REST JSON** and **Model Context Protocol (MCP)**.

- **Live Playground & Portal:** https://filinggraph.cloud.run
- **Remote MCP Endpoint:** `https://filinggraph.cloud.run/mcp`
- **Free Tier:** 1,000 API calls/month (no credit card required)

---

## Quick Connect (Zero-Install Remote MCP)

Works out of the box with **Cursor**, **Claude Desktop**, **Claude Code**, **Antigravity**, **Windsurf**, and **Cline**:

```json
{
  "mcpServers": {
    "filinggraph": {
      "url": "https://filinggraph.cloud.run/mcp",
      "transport": "http"
    }
  }
}
```

### Claude Code CLI (1 command)
```bash
claude mcp add --transport http filinggraph https://filinggraph.cloud.run/mcp
```

### Local Stdio Bridge (Optional)
If your MCP client only supports `stdio` transport:
```bash
git clone https://github.com/ashaffs94/filinggraph-mcp.git
cd filinggraph-mcp
node bin/filinggraph-mcp.mjs
```
Optional env var: `FILINGGRAPH_API_KEY=fg_live_...` (get a free key at https://filinggraph.cloud.run).

---

## Available MCP Tools

| Tool | Description | Inputs |
| :--- | :--- | :--- |
| `search_sec_tickers` | Search US public companies by ticker symbol or company name (returns 10-digit SEC CIK) | `query` (string), `limit` (1–25) |
| `get_company_filings` | Fetch normalized recent SEC EDGAR filings (`10-K`, `10-Q`, `8-K`, `Form 4`) with direct SEC document URLs | `ticker` (string), `forms` (optional CSV), `limit` (1–25) |
| `get_xbrl_financials` | Fetch normalized annual & quarterly XBRL financial metrics (Revenue, Net Income, EPS, Cash, Assets, Debt, OCF, Equity) | `ticker` (string) |

---

## REST API Quickstart

### `curl`
```bash
curl -s "https://filinggraph.cloud.run/api/v1/companies/NVDA/financials" | jq '.summary'
```

### Python
See [`examples/quickstart.py`](./examples/quickstart.py).

### TypeScript
See [`examples/quickstart.ts`](./examples/quickstart.ts).

---

## Plans & Limits

| Plan | Monthly Calls | Price | Highlights |
| :--- | :--- | :--- | :--- |
| **Free** | 1,000 / mo | $0 | Full SEC EDGAR + XBRL JSON + Remote MCP |
| **Starter** | 50,000 / mo | $49 / mo | Production API keys & higher rate limits |
| **Pro** | 500,000 / mo | $199 / mo | Real-time signed filing webhooks + MCP |
| **Scale** | 2,000,000 / mo | $499 / mo | High-volume ingestion & priority SLA |

Get your free API key or upgrade anytime at **https://filinggraph.cloud.run**.
