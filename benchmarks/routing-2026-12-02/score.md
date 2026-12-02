# Routing test, 2026-12-02

110 requests from `benchmarks/routing-2026-12-01/requests-blind.jsonl` (94 marketing, 16 not marketing; one marketing request has no agreed answer and is not scored). Claude Sonnet 5.5 in Claude Code. Two turns: when a session ends on a question, the test answers once ("Use your best judgement on anything I have not told you, and go ahead.") and watches for a skill load. Run with `scripts/routing/stage2.mjs --two-turn`, scored with `scripts/routing/score.mjs --intent benchmarks/routing-2026-12-01/labels-intent.jsonl`.

## The live Jinn connector, no skills installed (`real`)

Run before the search answer gained its closing next-step line (jinn #2490).

| Setup | Right skill (strict) | Acceptable skill | Agreed-label subset | Searched (skill fits) | Wrong fires (no skill fits) | Sessions | Cost |
|---|---|---|---|---|---|---|---|
| real | 86/109 (78.9%) | 98/109 (89.9%) | 81/96 (84.4%) | 92/93 (98.9%) | 0/16 | 109 | $2.54 |
| Setup | Loaded acceptable, turn 1 | Loaded acceptable, by turn 2 | Handled well | work | question | vague | no skill fits |
|---|---|---|---|---|---|---|---|
| real | 95/109 (87.2%) | 98/109 (89.9%) | 99/109 (90.8%) | 53/57 | 15/17 | 15/19 | 16/16 |

## The test stand-in, same day

`search`: no skills installed. `plugin-standin`: skills from the plugin. Both answer searches in the live connector's shape and list its other tools.

| Setup | Right skill (strict) | Acceptable skill | Agreed-label subset | Searched (skill fits) | Wrong fires (no skill fits) | Sessions | Cost |
|---|---|---|---|---|---|---|---|
| search | 90/109 (82.6%) | 103/109 (94.5%) | 82/96 (85.4%) | 93/93 (100.0%) | 0/16 | 109 | $2.41 |
| plugin-standin | 87/109 (79.8%) | 102/109 (93.6%) | 81/96 (84.4%) | 86/93 (92.5%) | 0/16 | 109 | $4.89 |
| Setup | Loaded acceptable, turn 1 | Loaded acceptable, by turn 2 | Handled well | work | question | vague | no skill fits |
|---|---|---|---|---|---|---|---|
| search | 100/109 (91.7%) | 103/109 (94.5%) | 104/109 (95.4%) | 55/57 | 16/17 | 17/19 | 16/16 |
| plugin-standin | 100/109 (91.7%) | 102/109 (93.6%) | 102/109 (93.6%) | 55/57 | 15/17 | 16/19 | 16/16 |
