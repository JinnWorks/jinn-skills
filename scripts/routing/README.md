# Routing test rig

This rig answers one question: when someone asks an assistant for marketing work, does the assistant reach for the right Jinn skill?

It runs real Claude Code sessions, one request each, and stops each session the moment it loads a skill, so no job is ever done. The score is which skill it loaded, checked against labels written before the run. It can point at a stand-in connector that runs on this machine or at the real Jinn connector.

There are two stages:

- **Stage 1** tests the search on its own, with no assistant. For each request it asks: is the right skill in the search's top five? This is cheap and fast.
- **Stage 2** runs real sessions. Each setup (an "arm") installs the skills a different way and gives the assistant different help.

## Files

| File | What it is |
|---|---|
| `stage1.mjs` | Search alone. `--mode haiku` is the search the connector uses; `bm25` and `bm25-desc` are keyword baselines. |
| `stage2.mjs` | Real sessions, one folder per arm. |
| `stream.mjs` | Reads a session's event stream into a result row. |
| `score.mjs` | Prints the results table for a stage 2 results file. |
| `search-server.mjs` | The stand-in connector: `find_skill` and `get_skill`, with the same texts the real connector ships. |
| `haiku-search.mjs` | The stand-in's search: Haiku reads every skill description and names the best five. |
| `catalog.mjs` | Loads `skills/*/SKILL.md`, plus the keyword baseline. |
| `instructions.md` | The connector's server instructions, word for word as the real connector ships them. |
| `instructions-skill-only.md` | A control: "pick the installed skill", with no search. |
| `../../benchmarks/routing-2026-12-01/` | The request set (`requests-blind.jsonl`), the labels, and the 12-01 results. |

Groups (used by the `pack` arms) come from the root `categories.json`.

## The arms

| Arm | Skills | Connector | What it tells you |
|---|---|---|---|
| `all` | All, as project files | None | The baseline: how often an assistant reaches for a skill unaided |
| `plus` | All, as project files | Stand-in, with instructions | The search-first instruction, measured locally |
| `search` | None | Stand-in, with instructions | Search and `get_skill` alone, as on hosts with no skills installed |
| `all-instr` | All, as project files | Stand-in, skill-only instruction, no tools | The instruction without the search |
| `plus-noinstr` | All, as project files | Stand-in, tools but no instruction | The search without the instruction |
| `pack` | Only the answer's group | None | See the caveats: it knows the answer |
| `pack-instr` | Only the answer's group | Stand-in, skill-only instruction | Same caveat |
| `real` | None | The real connector | What a host with no skills installed gets |
| `real-installed` | All, as project files | The real connector | The real connector next to `plus` |
| `plugin` | All, as a plugin (`--plugin-dir`) | The real connector, bearer token | The one-install path: skills named like `jinn:social-posts` |

On the real-connector arms, the instructions and the tools come from the connector itself. The rig allows only `find_skill` and `get_skill`. If the session calls any other connector tool, the rig records it as a wrong-tool call. The connector's name in the config is `jinn` (change it with `--connector-name`). The rig reads tool names by shape (`mcp__<name>__find_skill`), so any name works.

**The plugin arm.** The Claude Code docs document `--plugin-dir` for loading a plugin from a local folder for one session: <https://code.claude.com/docs/en/plugins/create#load-a-plugin-from-a-directory-or-zip>. The arm passes that flag to each `claude -p` session.

- **The folder:** point `--plugin-dir` at the plugin's root, the folder holding `.claude-plugin/plugin.json`. For this repo, once it is a plugin, that is the repo root. Pointed at a marketplace root, Claude Code does not read `marketplace.json`.
- **The connector:** headless sessions cannot sign in. The CLI reference says `--strict-mcp-config` skips a plugin's own servers, so the plugin's sign-in entry is ignored and the connector is reached with the bearer token: <https://code.claude.com/docs/en/cli-reference>.
- **Not yet run:** the docs do not say in so many words that `--plugin-dir` works with `-p`. At session start the rig looks for two signs that the plugin loaded: skills named `jinn:<skill>`, and the plugin folder in the session's plugin list. If neither shows, the session is left out of the score as "plugin skills not loaded". If three sessions in a row fail their setup, the run stops.
- **Agents:** a plugin also loads its `agents/` folder unless its manifest says otherwise, so this arm measures whatever the manifest ships.

## Running it

Run from the repo root. Always try a dry run first. It builds every arm folder and config and prints each command, but launches nothing and needs no keys. Put your connector's address in place of the example URL. To include the `plugin` arm, add `plugin` to `--arms` and pass `--plugin-dir <plugin root>`. The rig refuses a folder without `.claude-plugin/plugin.json`, and this repo has none until it becomes a plugin.

```bash
node scripts/routing/stage2.mjs --work /tmp/routing --dry-run --limit 3 \
  --requests benchmarks/routing-2026-12-01/requests-blind.jsonl \
  --labels benchmarks/routing-2026-12-01/labels.jsonl \
  --arms all,plus,search,real,real-installed \
  --connector-url "https://connector.example.com/api/mcp"
```

**Stage 1** (search alone):

```bash
node scripts/routing/stage1.mjs --mode haiku \
  --requests benchmarks/routing-2026-12-01/requests-blind.jsonl \
  --labels benchmarks/routing-2026-12-01/labels.jsonl [--misses]
```

**Stage 2** (real sessions; the results file is `<work>/results.jsonl`, and a re-run resumes where it stopped):

```bash
node scripts/routing/stage2.mjs --work <dir> \
  --requests benchmarks/routing-2026-12-01/requests-blind.jsonl \
  --labels benchmarks/routing-2026-12-01/labels.jsonl \
  --arms all,plus --budget 10 [--concurrency 4] [--limit N]
node scripts/routing/score.mjs <dir>/results.jsonl
```

For the real connector, add `--connector-url <url>` and set `JINN_RIG_TOKEN` in the environment.

**Scoring.** By default `score.mjs` uses the label stored in each row when it ran. Add `--labels <file>` to re-score every row against a newer labels file.

A session whose setup never worked is left out of the table and listed below it. That covers a connector that failed to connect or is missing, a connected connector that does not offer `find_skill`, and a plugin that did not load. Such a session says nothing about routing. A re-run tries those sessions again, and the table keeps the newer row.

## What it costs

Both stages bill an Anthropic API key, not a subscription. Name the key and the expected dollars before every run.

- **Stage 1:** about $0.03 for the whole request set (Haiku).
- **Stage 2:** about $4 an arm for 110 requests (Sonnet). `--budget` stops the run at a dollar figure; the default is $40.
- **Real-connector arms:** the search also spends on the connector's side, about $0.002 a search.

## Environment variables

Names only. Never put a value in a file, a command line or a results file.

- `ANTHROPIC_API_KEY`: stage 1 and stage 2. It is passed through to the sessions and never printed.
- `JINN_RIG_TOKEN`: the real-connector arms. It is sent as a bearer token. The rig's config file holds the literal `${JINN_RIG_TOKEN}`, which Claude Code fills in from the session's environment. The rig refuses to run if the token appears on its command line, and it scrubs the token from every line it prints or writes.
- `ROUTING_SEARCH` (optional): the stand-in's search, `haiku` (the default) or `bm25`.

The Claude Code docs describe `${VAR}` filling for `.mcp.json` files. That it works the same way for a file passed with `--mcp-config` has not been checked. If the first real session reports the connector as failed, check this first.

## The standing rule

- **Every pull request that adds or changes a skill description** runs the stage 1 Haiku check (about $0.03) and reports "best in top five" against main.
- **Before a batch of new skills merges,** run the instruction arm (`plus`, or the real-connector arms once they are live) at the same time as the same arm on main.
- **Pass:** the new skill is found for its own requests, and the total stays within 3 points of main. 3 points is the swing measured between two same-day runs on 12-01.
- **Compare same-time runs only, and judge totals, not single requests.** The same setup drifts from day to day, and any one request flips between runs.
- **New skills add requests to the set.** The requests are written blind, without looking at the skill's description, and labelled separately by two labellers.

## Known caveats

- **One repeat only.** Every 12-01 number is a single pass. The 3-point swing is the only measure of noise.
- **The `pack` arms know the answer.** They install the group that holds the labelled skill, so they are an upper bound for grouped installs, not a real install.
- **Wrong-fire counts are too small to compare.** Only 16 to 18 requests have no fitting skill.
- **Stage 1 is an upper bound.** It searches with the person's exact words. In a real session the assistant writes the query.

## The 12-01 results

The stored files in `benchmarks/routing-2026-12-01/` were made before the changes below. They are kept as they were.

- **Labels:** the result and score files were scored under the old labels. Since then two requests have been ruled marketing asks: r018 is now `suite-orchestrator` and r032 is now `marketing-decision`. To see the effect, run `score.mjs --labels benchmarks/routing-2026-12-01/labels.jsonl`.
- **Texts:** they used the earlier stand-in texts, which said "115" and gave a different `get_skill` description.
- **Groups:** the old packs file had the same ten groups as today's `categories.json`.
- **Searched column:** it now shows a figure for every arm.
