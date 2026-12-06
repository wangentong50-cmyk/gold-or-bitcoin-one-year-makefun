// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
// The pick: Bitcoin. Written 2026-12-06 ~09:30 CST — BTC ~$43,100 after a
// ~66% drawdown from its $126,021 October high, gold ~$3,795/oz sitting near
// its highs and paying nothing. A year out, the panic low is the buy and the
// metal at the top has nowhere to go. One line, pick plus reason.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin, not gold: a year from now BTC's $43,000 panic low looks like the buy of the cycle, while gold at $3,795 sits near its highs paying nothing and waiting for a reason to move.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, pick plus reasoning in a single line.
// Revision: header wording reviewed once more before submission; entry text unchanged.
