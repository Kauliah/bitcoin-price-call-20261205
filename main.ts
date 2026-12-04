// Bitcoin Price Call: One Number, One Case — forecast for 21:00 WIB
// (14:00 UTC) on 5 December 2026.
//
// The call, grounded 4 Dec ~10:47 WIB (CoinGecko $52,309, Coinbase
// $52,243, 24h change about -11.8%): the 3 Dec crash to $50,700 was a
// fear shock from the NSA/CISA post-quantum warning, not a protocol
// break — the agencies said there is no immediate threat, and breaking
// BTC's signatures needs 1,200+ error-corrected qubits against the tens
// that exist today. The flush is done ($2.6B liquidated, about 90% of
// it longs; $3.58B of exchange inflows already absorbed) and ETF flows
// flipped to +$190M after a 10-session $4.18B drain. Price is holding
// above the $50,700 low near Glassnode's realized price of $52,900,
// and the bounce is stalling just under the 38.2% retracement of the
// $58,900 -> $50,700 drop — so the next ~34 hours retrace to that
// level, $53,800 (38.2% = $53,832, rounded). If the $50,700 low breaks,
// the call fails toward $48,000.

import { mkdirSync, writeFileSync } from "node:fs";

// Levels behind the call. TARGET is the 38.2% Fibonacci retracement of
// the crash drop, rounded to the nearest hundred — the forecast number
// is that level, not a round-number guess.
const CRASH_LOW = 50_700;
const PRE_CRASH_HIGH = 58_900;
const RETRACEMENT_382 = Math.round(
  CRASH_LOW + 0.382 * (PRE_CRASH_HIGH - CRASH_LOW),
); // 53,832
const TARGET = 53_800;

const FORECAST =
  "BTC $53,800 at 21:00 WIB 5 Dec 2026. The $50,700 crash was fear, not a break: NSA says no immediate threat, needs 1,200+ qubits, not tens. $2.6B flushed, ETFs flipped +$190M — $53,800 is the 38.2% retracement of the $58,900→$50,700 drop. Break $50,700, fails toward $48,000.";

function main(): void {
  const text = FORECAST.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The text must carry the number the levels above produce, and the
  // target hour — if either is ever edited out, fail loudly instead of
  // submitting a forecast with no price or no time.
  if (!text.includes(`$${TARGET.toLocaleString("en-US")}`)) {
    throw new Error(`entry must name the target $${TARGET.toLocaleString("en-US")}`);
  }
  if (!text.includes("21:00 WIB 5 Dec 2026")) {
    throw new Error("entry must name the target hour 21:00 WIB 5 Dec 2026");
  }
  if (Math.abs(RETRACEMENT_382 - TARGET) > 100) {
    throw new Error(
      `target $${TARGET} drifted from the 38.2% level $${RETRACEMENT_382}`,
    );
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
