// Bitcoin Price Call: One Number, One Case — forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026.
//
// The call, grounded 4 Dec ~10:40 WIB (CoinGecko, Coinbase and Kraken all
// near $52,450; 24h change about -11.5%): the 3 Dec crash to $50,700 was
// a fear shock from the NSA/CISA post-quantum warning, not a protocol
// break — the agencies said there is no immediate threat, and breaking
// BTC's signatures needs 1,200+ error-corrected qubits against the tens
// that exist today. The flush is done ($1.8B of longs liquidated, about
// 90% of all liquidations) and ETF flows flipped to +$190M after a
// 10-session $4.18B drain. Price is holding above the $50,700 low near
// Glassnode's realized price of $52,900, so the next ~34 hours retrace
// part of the $58,900 -> $50,700 drop toward $54,000. If the $50,700 low
// breaks, the call fails toward $48,000.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC $54,000 at 21:00 WIB 5 Dec 2026. The $50,700 crash was fear, not a break: no immediate threat per the NSA, cracking BTC needs 1,200+ qubits, not tens. $1.8B of longs flushed, ETF flows flipped to +$190M — retracement to $54,000. If $50,700 breaks, it fails toward $48,000.";

function main(): void {
  const text = FORECAST.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
