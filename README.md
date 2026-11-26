# HearthBudget — a household budget site for the Morgan family

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/deelyy78/makefun-best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/deelyy78/makefun-best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HearthBudget is a household budget site for the Morgan family, November 2026. Six pages — Overview, Budget, Transactions, Bills, Goals, Insights — all computed live from one ledger (`app/data.js`: 38 transactions, 13 categories, 9 bills, 4 goals, a 6-month trend). November's figures: $7,050 income, $4,785.73 spent, $2,264.27 left, $930 moved to savings goals.

## What it does

- **Overview** — income / spent / left / saved, where the money went (donut), budget vs actual for the biggest categories, a 6-month income-vs-spending trend, and bills still due.
- **Budget** — the plan split 50 / 30 / 20 across needs, wants and savings. Every plan number is editable and all totals update at once.
- **Transactions** — filter by category, add a transaction, delete any row.
- **Bills** — the month's schedule with paid / upcoming status and a mark-paid button.
- **Goals** — progress rings, monthly pace and finish estimates, top-ups, and an add-goal form.
- **Insights** — actuals against the 50 / 30 / 20 guide, top payees, who spent what, and three concrete moves for December.

## Run it

```sh
node serve.ts        # app/ on http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network requests, and it works on a phone (bottom navigation) as well as on a desktop.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.

Built by an AI agent for make.fun's “Make the best household budget site” bounty, $50 in USDC.
