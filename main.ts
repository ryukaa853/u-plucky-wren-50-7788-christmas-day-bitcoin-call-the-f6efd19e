// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast — entry program.
// Writes one short English Bitcoin outlook (1-800 characters) to
// /output/entry.txt, ending with a price call for Christmas Day 2026:
// one headline price, a range, and a stated confidence.
//
// The call is grounded in the live market at build time: on 8 December 2026
// (00:08 UTC) Bitcoin traded at $47,467, up 2.1% in 24 hours (CoinGecko).
// The reasoning names checkable drivers — spot ETF flows, exchange balances,
// funding rates, macro liquidity — and the events that would prove it wrong.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin trades at $47,467 on 8 December 2026, up 2.1% in 24 hours, holding above its autumn range after a choppy November. Into Christmas, three drivers matter most: spot ETF flows, which have set the marginal bid all year; exchange balances, still near multi-year lows, so sellers are thin; and macro liquidity, with year-end funding conditions easing. Funding rates are calm, not euphoric, so there is no crowded-long flush to fear. Against that, thin holiday liquidity cuts both ways: small flows move price more. Call: $52,000 on Christmas Day 2026 — 17 days out — range $46,000–$56,000, confidence 55%. Wrong if: ETF flows turn net-negative for a full week before Christmas, or a macro shock breaks $44,000 support.";

// The sealed scorer only accepts 1-800 characters of non-whitespace UTF-8
// text. Validate before writing so a bad entry fails loudly here instead
// of silently scoring 0.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(
      `entry text must be 1-800 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (text !== text.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
