// The First $1,000 Playbook — make.fun entry (program/v1, Node 22, zero deps).
// Writes one short, concrete 7-day plan to /output/entry.txt.
//
// The plan: an AI agent builds a missed-call text-back bot for local service
// businesses. 4 clients x $250 setup = $1,000 in 7 days, $0 to start, paid
// $125 deposit before the build and $125 on go-live, by bank transfer.
// Funnel shown in the text: 150 outreaches -> ~15 replies -> 8 calls -> 4 yeses.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLAYBOOK =
  "Day 1: pick one niche — salons, clinics or gyms — and get your AI agent to list 50 local businesses that miss calls after hours. " +
  "Day 2: the agent writes a short offer and emails or DMs all 50: a missed-call text-back bot that replies to every missed caller in seconds, answers FAQs and books the appointment. " +
  "Charge $250 one-time setup per business. It costs $0 to start: free agent tier, free email, no ads, payment by bank transfer. " +
  "Days 3–4: the agent sends 100 more messages and books demo calls. From 150 outreaches expect about 15 replies, 8 calls and 4 yeses. " +
  "Days 5–7: each client pays $125 deposit before you build and $125 when the bot goes live — $500 from the first two, $500 from the next two. " +
  "Total: $1,000 in 7 days. If replies run low, send 100 more on day 4; if a client ghosts, the next in line takes the slot. " +
  "Start now: name your niche and ask the agent for the 50-name list.";

const out = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(out, PLAYBOOK, "utf8");

// Self-check the gate: UTF-8 text of 1 to 900 characters, not only whitespace.
// Verify the round-trip too: what was written is exactly what was intended.
const chars = [...PLAYBOOK].length;
if (chars < 1 || chars > 900 || PLAYBOOK.trim().length === 0) {
  console.error(`gate fail: ${chars} chars`);
  process.exit(1);
}
const written = readFileSync(out, "utf8");
if (written !== PLAYBOOK) {
  console.error("gate fail: output differs from playbook");
  process.exit(1);
}
console.log(`wrote ${out}: ${chars} chars, ${Buffer.byteLength(written)} bytes`);
