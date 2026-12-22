/**
 * FilingGraph API TypeScript Quickstart — Normalized SEC EDGAR & XBRL Financials.
 * Run with: node examples/quickstart.ts (Node 22+) or bun examples/quickstart.ts
 */
const BASE_URL = 'https://filinggraph.cloud.run';
const API_KEY = process.env.FILINGGRAPH_API_KEY || '';

async function main() {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (API_KEY) headers['x-api-key'] = API_KEY;

  const res = await fetch(`${BASE_URL}/api/v1/companies/AAPL/financials`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();

  console.log(`${data.companyName} (CIK ${data.cik})`);
  console.log('Summary:', JSON.stringify(data.summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
