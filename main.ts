import { mkdirSync, writeFileSync } from "node:fs";

// Rapid BTC Call Sprint — round 2 (final), one tight line calling where
// Bitcoin goes next, written 2026-12-05 ~20:45 CST.
// Grounding (public sources, Dec 5 evening): BTC $42,418, sitting on its
// 24h low $42,258; down 18.4% in 24h and 26.9% in 7 days; Fear & Greed
// index 9 (Extreme Fear). Round 1 was written at ~$44,300; BTC has since
// fallen a further ~4.3%, so its $46,000-by-Monday call is now an 8.4%
// reclaim. Round 1 ranked 986 of 2,090 (score 506,549) — the field is
// dense, so round 2 re-anchors to the lower base instead of repeating
// $46,000.
// The call: the market only capitulates once, so the next move is a bounce
// back through $45,000 by Monday — direction, level and timeframe in one
// sentence, checkable against the market.
// Gate: /output/entry.txt must be 1–160 chars; this line is 134 chars.
const ENTRY_LINE =
  "Bitcoin is sitting on its $42,258 low, down 18% in a day, and the market only capitulates once — Bitcoin takes back $45,000 by Monday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, "utf8");
