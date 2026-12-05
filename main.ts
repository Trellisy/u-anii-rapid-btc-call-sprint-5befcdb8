import { mkdirSync, writeFileSync } from "node:fs";

// Rapid BTC Call Sprint — one tight line calling where Bitcoin goes next,
// written 2026-12-05 ~14:20 CST, hours after the crash.
// Grounding (public sources, Dec 5): BTC ~$44,300, down ~15% in 24h and
// ~26% in a week; intraday low $41,541 (lowest since early 2024); $3.7B of
// liquidations in the cascade; Fear & Greed index 9 (extreme fear).
// The call: the forced sellers are flushed, so the next move is a bounce
// back through $46,000 by Monday — direction, level and timeframe in one
// sentence, checkable against the market.
// Gate: /output/entry.txt must be 1–160 chars; this line is 118 chars.
const ENTRY_LINE =
  "Fear & Greed reads 9, $3.7B got liquidated, and the sellers are out of sellers — Bitcoin takes back $46,000 by Monday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
