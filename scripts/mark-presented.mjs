/**
 * Switches the IRIS'27 paper from "presenting" to "presented" once the conference is over.
 * Run by .github/workflows/paper-presented.yml. Before the date it changes nothing,
 * and running it again after the switch changes nothing either.
 *
 *   node scripts/mark-presented.mjs              the real switch
 *   node scripts/mark-presented.mjs --rehearse   ignore the date, to test the switch
 */
import { readFileSync, writeFileSync } from "node:fs";

const SWITCH_ON = "2027-01-04"; // the day after the conference, Indian time
const FILE = "src/content/research.ts";

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
if (today < SWITCH_ON && !process.argv.includes("--rehearse")) {
  console.log(`Today is ${today}. The switch happens on ${SWITCH_ON}. Nothing changed.`);
  process.exit(0);
}

const text = readFileSync(FILE, "utf8");
if (/^\s*presented: true,/m.test(text)) {
  console.log("Already marked as presented. Nothing changed.");
  process.exit(0);
}
const next = text.replace(/^(\s*)presented: false,/m, "$1presented: true,");
if (next === text) {
  console.error(`No "presented: false," line found in ${FILE}.`);
  process.exit(1);
}
writeFileSync(FILE, next);
console.log("Marked the paper as presented.");
