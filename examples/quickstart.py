"""FilingGraph API Python Quickstart — Normalized SEC EDGAR & XBRL Financials."""
import os
import urllib.request
import json

BASE_URL = "https://filinggraph.cloud.run"
API_KEY = os.environ.get("FILINGGRAPH_API_KEY", "")


def get_financials(ticker: str) -> dict:
    url = f"{BASE_URL}/api/v1/companies/{ticker.upper()}/financials"
    headers = {"Accept": "application/json"}
    if API_KEY:
        headers["x-api-key"] = API_KEY
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    data = get_financials("NVDA")
    print(f"{data['companyName']} (CIK {data['cik']})")
    for metric, info in data.get("summary", {}).items():
        if info:
            print(f"  {metric}: {info['value']:,} {info.get('unit', '')} ({info.get('form')} {info.get('end')})")
