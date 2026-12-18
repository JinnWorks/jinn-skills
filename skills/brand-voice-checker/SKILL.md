---
name: brand-voice-checker
description: "Find out whether your copy sounds like a person or like default-LLM writing: a 0-100 reads-human score, every generic-AI tell quoted and rewritten (hedging, em-dash cadence, empty intensifiers). Use when asking 'does this sound like AI?' For a red-line against your brand's rules, use brand-guardrails-review; for product facts before sending, use pre-post-check; for the evidence behind claims, use claim-provenance-checker; for whether an answer engine would quote it, use citability-checker. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Brand Voice Checker

Deliverable: **an on-brand score (0–100) plus a tell-by-tell breakdown** for one pasted piece of copy — each generic-AI writing tell quoted and rewritten, banned-word hits (if a list is supplied), and a structural checklist — so a marketer can tell in one pass whether copy reads like a person or like an LLM's default voice.

Works standalone against a published checklist of AI writing tells. Connected to Jinn, the banned words and tone calibration also come straight from the brand's real Brand DNA — no list to supply. This is a narrower tool than a full strategy audit — it's asking "does this sound like AI," not "does this hold the brand's line" (for the latter, see `brand-messaging-audit`; for a full tone/strategy red-line, see `brand-guardrails-review`).

## The deliverable

```
VOICE CHECK — <what was scored>

On-brand score: XX/100        Verdict: READS HUMAN / READS AI-ISH / READS AI

Generic-AI tells (N found):
  › "<quoted phrase, exact>"
    Tell:  <hedging | em-dash overuse | symmetric listicle | empty intensifier |
            throat-clearing open | vague superlative | signpost pile-up | ...>
    Why:   <one line — what makes it read as default-LLM voice>
    Fix:   "<rewrite that keeps the point, drops the tell>"

Banned-word hits (N found):     [only if a list was supplied or grounded]
  › "<word>" — "<quoted context>"

Structural checks:  sentence-length variance · specificity (names/numbers vs
                     vague claims) · passive-voice ratio · paragraph rhythm
                     [pass/fail each, one line why]

Clean:  <what's already good — say so, don't only flag problems>
```

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

## Procedure (standalone — no Jinn connection needed)

### 1. Intake

| Field | Capture |
|-------|---------|
| Copy | the pasted text to score (required) |
| Banned words | a user-supplied list, if they have one [optional — skip that block and say so if absent] |
| Brand URL | optional. If given, fetch the visible text of the homepage or about page and derive a rough tone baseline (average sentence length, formality register, recurring phrases) to check the pasted copy for *consistency* against. This is a generic public-text read, not a brand-verified voice record — label it "unverified, from a quick site read" in the output. If no URL, score against professional-copy norms only. |

### 2. Run the generic-AI-tells checklist (published heuristics)

Scan line by line for each tell. Quote the exact phrase — never paraphrase the offending text — and write a fix that keeps the sentence's point.

| Tell | What to look for |
|------|-------------------|
| Hedging cushions | "it's worth noting," "in many ways," "arguably," "can help," "tends to" — softening a claim that should just be made |
| Em-dash / staccato overuse | repeated em-dash clause-chaining as a substitute for real sentence variety |
| Symmetric listicle cadence | "not just X, but Y" and rule-of-three triads repeated more than once in short copy |
| Empty intensifiers | "truly," "genuinely," "incredibly," "remarkably" stacked with no specific backing them up |
| Throat-clearing opens | "In today's fast-paced world," "In an era where...," "Let's dive in" |
| Vague superlatives | "industry-leading," "cutting-edge," "seamless," "world-class" with no name or number behind it |
| Signpost pile-up | "firstly... secondly... finally" in copy that isn't a formal list |
| Participle-opener pile-up | "Boosting X. Driving Y. Delivering Z." fragments doing the work full sentences should |
| Corporate warm-fuzzy closers | "we're excited to," "we can't wait to," "we're thrilled to announce" |
| Symmetric sentence-length monotony | every sentence landing at nearly the same length and rhythm — read it aloud, it sounds like a metronome |

### 3. Banned-word scan (if a list was supplied)

Case-insensitive match against the user's list. Quote each occurrence with its surrounding context (don't just say "found"), and flag the real casing used. No list supplied and no Jinn connection → skip this block and say so plainly rather than inventing one.

### 4. Structural checks

Run these four, pass/fail with one line of reasoning each:
- **Sentence-length variance** — is there real rhythm, or does every sentence run the same length?
- **Specificity** — do claims carry a name, number, or concrete detail, or do they float on adjectives?
- **Passive-voice ratio** — is the copy hiding its actor behind passive constructions more than occasionally?
- **Paragraph rhythm** — for longer copy, does paragraph length vary, or is every block the same size?

### 5. Score it

Start at 100. Subtract per generic-AI tell found (weight the flagrant ones — throat-clearing opens, stacked intensifiers — higher than a single mild hedge). Subtract more per banned-word hit than per tell — a banned word is a harder rule. Subtract a smaller amount per failed structural check. Bands: **85–100 READS HUMAN** · **60–84 READS AI-ISH** · **below 60 READS AI**. State the score plainly; don't round up to be nice.

### 6. Assemble and deliver

List what's already clean, not just what's flagged — the writer needs to know what to keep. Use the deliverable format above.

## If a Jinn MCP connection is present

Read the banned words and the tone calibration straight from the brand's own record.

1. Call **`get_token_context`** for the brand slug(s) (`brand_slugs`). Match the user's named brand, or use the one in scope.
2. Call **`get_brand_dna_public`** with `{ "slug": "<slug>" }`.

   On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

3. Recalibrate the checklist against the projection:

| Projection field | Drives |
|-------------------|--------|
| `bannedWords[]` · record `words_to_avoid` | **Replaces** the user-supplied list — the brand's own hard red-line. |
| `safeWords[]` · record `words_to_use` | Vocabulary to reach for in every rewrite — the brand's own approved language. |
| `tonalAttributes[]` · record `tone` | Recalibrates *which* generic-AI tells actually matter for this brand — an intensifier-heavy, hyperbolic brand may tolerate what a reserved, precise one can't. Judge each tell against these, not a universal list. |
| `slangPolicy` · record `slang_policy` / `formattingConstraints` · record `writing_rules` | The structural-check thresholds (casing, emoji, hashtags, register) become this brand's actual rules rather than professional-copy defaults. |
| `messagingPillars[]` · record `message_pillars` | Optional note only — if a line drifts from a pillar, flag it as a strategy note, not a score deduction; the full tone/strategy red-line is `brand-guardrails-review`'s job, not this skill's. |

Drop the "unverified site read" URL step entirely once connected — the DNA record supplies directly what that step was inferring.

Ghost runs a deeper, two-pass voice analysis with a calibrated score server-side once you're working inside the product — this skill's score is the closest approximation reachable from the public projection, not that engine. State which state you reached ("scored against `<brandName>`'s real banned words and tone" vs. "scored against the published AI-tell heuristics") so the user can see the grounding did work. This skill stops at the score.

Only the fields above exist on a public token — there is no competitor, differentiation, platform-fit, or pricing data in the projection. On the Brand plan and up, `get_brand_dna` returns the brand's recorded competitive playbook and pricing: call it only when your tool list shows it, and use that data only from that call. Otherwise don't reference it or ask for it.

## When a call fails

Read the JSON-RPC error and act (sign-in failures carry `data.code`, tool errors carry `data.kind`, a plan limit is error code `-32004`):

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"brand-voice-checker"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling: a paid token is renewed there, never swapped for a demo one. Otherwise request a fresh token: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"brand-voice-checker"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug [anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)). Re-add the server with the CLI form:
  ```bash
  claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
    --header "Authorization: Bearer <token>"
  ```
- **tool error, `data.kind` is `not_found`** on `get_brand_dna_public` → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it returns.
- **No token / no connection** → the checklist still runs in full against published heuristics and any user-supplied banned words; note the score is against the published checklist rather than the brand's own rules, and connect Jinn to check against those too.

## What just became possible

You can now tell, in one pass, whether a piece of copy reads like a person wrote it or like an AI's default voice — with every giveaway quoted and rewritten, not just a vague "this sounds a bit generic." Paste any headline, email, or landing section and get a reads-human score plus the exact fixes. It runs against a published checklist of AI writing tells the moment the skill is installed — no account, no setup.

## Try this now

1. **Score a paragraph for AI tells** — `Score this copy for how human it reads and quote every generic-AI tell with a fix: "In today's fast-paced world, our cutting-edge platform empowers teams to seamlessly unlock their true potential."` → a reads-human score out of 100, each tell (throat-clearing open, vague superlatives, empty intensifiers) quoted and rewritten.
2. **Check copy against your own banned words** — `My banned words are: leverage, synergy, unlock. Score this and flag any hits: "We help teams leverage their data to unlock growth."` → the score plus each banned word quoted in context with a clean rewrite.
3. **Compare two drafts and get a verdict** — `Which of these reads more human and why? A: "We built this for people who hate meetings." B: "Our solution optimizes collaborative workflows."` → a winner with the tell-by-tell reasoning behind the call.
4. **Fix a line without losing the point** — `Rewrite this to drop the AI tells but keep the meaning: "We're thrilled to announce a truly revolutionary approach to customer engagement."` → a rewrite plus a note on which tells it removed.

## Compounds with

- `brand-guardrails-review` — this scores whether copy reads human; that red-lines the same copy against a brand's actual tone and rules, the natural next step once the voice is clean.
- `brand-messaging-audit` — takes the copy up a level, checking whether it holds the brand's strategic line, not just its voice.
- `content-atomizer` — run a long asset through the atomizer first, then voice-check each derivative before it ships.

---

*Grounding + three-state contract by Jinn. MIT.*
