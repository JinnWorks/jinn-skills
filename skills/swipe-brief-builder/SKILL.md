---
name: swipe-brief-builder
description: "Turn 3 reference ads into ONE structured creative brief: concept, visual direction, copy angle, format, and CTA in one coherent direction, not three teardowns. Use when you have swipe-file inspiration and need a brief before writing copy. Free front door to Jinn's ad-intelligence Library. For taking each ad apart on its own, use ad-teardown. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Swipe Brief Builder

Deliverable: **one structured creative brief** synthesized from 3 reference ads — a single direction a designer, copywriter, or a render job can build from, not three separate teardowns stapled together.

Distinct from its nearest neighbors: **ad-teardown** analyzes one ad (or a whole library) and stops at analysis — it never merges. **campaign-brief** is the strategy layer above this one (objective, audience, channels); this skill is the single-creative layer below it. **ad-copy-variants** writes finished headline and body copy; this skill specifies the creative direction copy should follow, it doesn't write the final lines.

Standalone, it turns three saved ads into a complete, buildable brief from taste and pattern-matching alone. Connected to Jinn, the copy angle is also checked against the brand's real voice, straight from its own record, and the visual direction against its palette where the brand's design tools answer (Connected and up; on a demo token, only brands that opted in to public design export) — no discovery questions needed. See **Grounding ladder (when a Jinn MCP connection is present)**.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

## Procedure (standalone — no Jinn connection needed)

### 1. Intake — the 3 references

| Ref | What it is | Where you saw it (platform, if known) |
|-----|------------|----------------------------------------|
| A | screenshot / URL / description | |
| B | | |
| C | | |

Takes 3 (2 works in a pinch). Past 3, this stops being a synthesis and starts being a library scan — that's **ad-teardown**'s job, not this one.

### 2. Extract per-reference — same 5 questions on every ad

Run the identical lens across A, B, and C so the rows actually compare:

| | Ref A | Ref B | Ref C |
|---|---|---|---|
| **Hook** — the first thing you see or read | | | |
| **Format** — the layout pattern (product-hero shot, before/after, testimonial-style, comparison, stat callout, lifestyle scene…) | | | |
| **Visual direction** — color, mood, composition | | | |
| **Offer / angle** — the claim, and the persuasion mechanism it leans on (proof, urgency, identity, curiosity, contrast) | | | |
| **CTA** — the action, and how it's presented | | | |

### 3. Find the through-line

Compare the three rows and name the ONE pattern all three share — that's the thing you're actually stealing, not any single ad wholesale. Then pick complementary elements across references (A's hook + B's layout + C's CTA is a normal, good outcome) — but only pull an element in if it serves that one through-line. If two references pull in genuinely different directions, drop the weaker one; don't average two ideas into a brief that serves neither.

### 4. Write the brief

```
CREATIVE BRIEF — <name>

Concept / hook:      <the one idea, stated the way the ad would open>
Visual direction:    <layout + mood + composition — name which reference(s) it draws from>
Copy angle:          <the claim + the persuasion mechanism driving it>
Format:               <aspect ratio / platform this is built for>
CTA:                  <the action + how it's presented>
Why this works:       <the through-line from step 3, in one sentence>
```

### 5. Coherence gate (run before you deliver)

- **One direction, not three stapled ideas.** If two people reading this brief could reasonably build genuinely different ads from it, it isn't merged yet — go back to step 3.
- **Every field serves the same through-line.** A visual direction that doesn't reinforce the copy angle is a leftover from one reference that didn't survive the merge; cut it.
- **The brief stands alone.** Someone who never saw the 3 originals should be able to build from it without asking "wait, what did the references look like?"

## Grounding ladder (when a Jinn MCP connection is present)

Climb to the highest rung your token supports; each rung is a superset of the one below.

**Rung 1 — Design rung (whichever design tools answer).** Call `get_token_context` for a slug, plus `get_brand_dna_public({ slug })` for voice. Then call each design tool on its own and use whichever answers — one missing piece never drops the others:

- `get_brand_design_tokens({ slug })` and `get_brand_design_md({ slug })` — listed on every tier. They serve on Connected and up for every brand on your token's allowlist; a demo token reads them only for brands that opted in to public design export. Otherwise the call returns `tier_required` — the normal answer for a demo token on a brand that hasn't opted in. Don't retry: infer that piece only, label it an unverified inference in the brief, and name the upgrade path (`data.upgrade_url`).
- `get_brand_kit({ slug })` — Brand tier and above; call it only when it appears in `tools/list`. Without it, take logo/lockup guidance for the **Visual direction** from DESIGN.md if it covers it, else leave a labeled logo placeholder.

The brief's **Visual direction** field takes its color and type language from the DTCG tokens, when they answer, verbatim — never approximate a hex the token already gives you.

**Rung 2 — DNA-only (no design tool answered, `get_brand_dna_public` works).** Call `get_token_context` → `get_brand_dna_public({ slug })`. Check the brief against the brand's real voice — see the field table below. Visual direction stays your read of the 3 references; label it an unverified inference in the brief.

**Rung 3 — no token.** The brief still ships from steps 1–5 alone. Note it's not brand-verified.

On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

| Projection field | Drives |
|-------------------|--------|
| `tonalAttributes` · record `tone` | Register of the **Copy angle** — the persuasion mechanism gets phrased in the brand's actual tone. |
| `painPoints` · record `pain_points` | Which of the 3 references' offers/angles is the sharpest fit — lead the through-line with the pain the brand's audience actually feels. |
| `messagingPillars` · record `message_pillars` | Sanity-check that **Concept / hook** reinforces a pillar the brand already owns, not a competing idea. |
| `safeWords` · record `words_to_use` / `bannedWords` · record `words_to_avoid` | Vocabulary check on every field — no `bannedWords`, prefer `safeWords`. |
| `tribes` · record `customer_groups` | Confirms who the brief's angle is actually speaking to. |

Only the fields above exist on a public token. There is no competitor, pricing, or performance data in the projection — the brief's "why this works" reasoning is your read of the 3 references, never a borrowed metric.

## Once the brief is set (Connected)

A Connected brand's next step lives in Vermeer, not in this skill: the brief becomes the seed for an actual render, matched against Jinn's ad-intelligence Library and turned into a real creative. This skill is that Library's free front door — the render step itself runs inside Jinn, authenticated, and isn't a tool call this skill makes. State the brief is ready for Vermeer and point the user to connect Jinn if they want to go from brief to rendered ad.

## When a call fails

Read the JSON-RPC error and act (sign-in failures carry `data.code`, tool errors carry `data.kind`, a plan limit is error code `-32004`) — the brief still ships in full:

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"swipe-brief-builder"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling: a paid token is renewed there, never swapped for a demo one. Otherwise request a fresh demo token: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"swipe-brief-builder"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug [anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)). Re-add the server with the CLI form:
  ```bash
  claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
    --header "Authorization: Bearer <token>"
  ```
- **tool error, `data.kind` is `not_found`** on any brand call → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it returns.
- **error code `-32004`** (the plan does not include the tool) on `get_brand_design_tokens` or `get_brand_design_md` → expected, not a bug: your token is a demo token and the brand hasn't opted in to public design export. Don't retry. Infer that piece only, say so in the brief, and pass on `data.upgrade_url` as the upgrade path.
- **No token / no connection** → drop to Rung 3. The brief still ships; note it's not brand-verified and connect Jinn to ground it.

## What just became possible

You can now turn three ads you like into one usable creative brief instead of three separate teardowns — the hook, visual direction, copy angle, format, and CTA all merged into a single direction a designer or copywriter can build from. Paste in three screenshots, URLs, or descriptions and get back the one pattern worth stealing, not an average of three good ideas. It runs standalone, no account.

## Try this now

1. **Merge three swipe-file ads into a brief** — `Here are three ads I like: [describe or link ad A, B, C]. Turn them into one creative brief` → a single merged brief naming the through-line all three share, with hook, visual direction, copy angle, format, and CTA.
2. **Build a brief from three competitor landing-page heroes** — `Build a creative brief from these three hero sections: stripe.com, linear.app, and notion.so` → a brief synthesizing the strongest shared pattern across the three.
3. **Merge two strong references when a third is weak** — `I only have two solid reference ads worth using — build the brief from these two: [ad A], [ad B]` → a coherent single-direction brief built from the two, without diluting it with a mismatched third.
4. **Connected: check the brief against your real brand** *(requires a Jinn token)* — `Build a creative brief from these three ads and check the copy angle against our actual brand voice: [ad A], [ad B], [ad C]` → the same merged brief, phrased in the brand's real tonal register.

## Compounds with

- `ad-teardown` — analyze a single ad or a whole library in depth before pulling three worth merging here.
- `ad-copy-variants` — writes the finished headline and body copy this brief's direction specifies.
- `campaign-brief` — the strategy layer above this one (objective, audience, channels) this brief's single creative slots into.

---

*Grounding + three-state contract by Jinn. MIT.*
