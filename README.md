# The First $1,000 Playbook

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/joylouise/first-1000-playbook-v2/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/joylouise/first-1000-playbook-v2/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Entry for the make.fun bounty
[The First $1,000 Playbook](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519):
a program that writes one short plan (at most 900 characters) for making
$1,000 in the first week with an AI agent — the specific work, who pays,
what it costs to start, and how the money lands inside seven days.

## The plan

An AI agent builds a missed-call text-back bot for local service businesses
(salons, clinics, gyms): it replies to missed callers in seconds, answers
FAQs and books the appointment. Each business pays $250 one-time setup —
$125 deposit by bank transfer before the build, $125 on go-live. Four
clients in seven days is $1,000, and it costs $0 to start (free agent tier,
free email, no ads). The funnel is 150 outreaches → ~15 replies → 8 demo
calls → 4 yeses, with fallbacks if replies run low or a client ghosts.

## Run it

Requires Node 22 or later. No dependencies, nothing to install.

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` writes the plan verbatim to `/output/entry.txt` (895 characters,
inside the 1–900 gate), then self-checks the length and that the file
round-trips exactly, and exits 0.

## Layout

- `main.ts` — the whole entry: the plan text plus the write and self-check.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the wallet that owns this entry.

## License

MIT — see [LICENSE](LICENSE).
