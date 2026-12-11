// Your Session Has Expired: The One-Line Version That Hurts
// make.fun competition: u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// Writes exactly one line (152 characters) to /output/entry.txt: the
// expired-session notice, rewritten so the punchline lands on the final
// words — the work was not lost, it was filed under "never happened".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your session has expired. Please log in again — your two-hour expense report, all 47 receipts attached, has been carefully filed under 'never happened.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
