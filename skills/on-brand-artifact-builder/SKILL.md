---
name: on-brand-artifact-builder
description: Build one self-contained HTML artifact — a slide deck, a landing-page section, or a 1080×1080 social carousel — with inline CSS/JS, no build step, and no external requests. One viewport per deck slide, fixed-crop carousels, responsive sections, and an anti-generic craft bar. Sharpest when connected to Jinn's Brand DNA over MCP.
---

# On-Brand Artifact Builder

Deliverable: **one self-contained `.html` file** — inline CSS and JS, no external requests, no build step — in one of three modes: (1) a **slide deck**, (2) a **landing-page section**, or (3) a **social carousel** of fixed 1080×1080 slides. It opens by double-click and looks intentional, not templated.

Standalone, it produces a tasteful, deliberate artifact from a good brief. Connected to Jinn, the brand's voice and positioning come straight from its own record; where the brand's design tools answer (Connected and up; on a demo token, only brands that opted in to public design export), every color, font, and radius comes from its design tokens too, with logo placement from its kit on the Brand tier — that's the delta.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

## Procedure (standalone — no Jinn connection needed)

### 1. Intake

| Field | Capture |
|-------|---------|
| Mode | slide deck · landing-page section · social carousel (1080×1080) |
| Purpose | the single job this artifact does |
| Audience | who reads it, and where they see it |
| Content readiness | **supplied** (use verbatim) or **to-draft** (you write it on-voice) |

If content is to-draft, write it in the brand's voice — grounded from the DNA fields below when connected, on-brief otherwise.

### 2. Generate the artifact

Build to the craft rules for the chosen mode. All three ship inline CSS/JS only — no CDN, no remote fonts, no fetch, no build step.

- **Slide deck** — one viewport per slide, **zero internal scrolling**. When content overflows, solve it by **splitting into another slide, never by shrinking text**. Size type with `clamp()` so it scales across displays. Include keyboard nav (`←`/`→`), progress dots, and a `prefers-reduced-motion` path that drops transitions.
- **Social carousel** — **fixed 1080×1080 px** per slide; once the crop is fixed, use fixed pixel sizing, not fluid units. Hold a per-slide density ceiling tuned to a 2–3-second mobile scan. Give every slide an explicit role: **cover**, one or more **body**, and a **CTA**.
- **Landing-page section** — semantic HTML, exactly **one clear CTA**, and a clean responsive pass at **360 / 768 / 1280**.

Across all modes, clear the **anti-generic checklist**: no default system fonts; no cliché gradient-on-white; at least one distinctive typographic or motion choice. And the **accessibility defaults**: semantic tags, text contrast at WCAG AA or better, visible focus states.

### 3. Quality gate (fixed — run before you deliver)

- Opens from `file://` with **zero network requests** (self-contained).
- Deck: every slide fits one viewport, no internal scrollbar (splitting done, not shrinking).
- Carousel: every slide is exactly 1080×1080, within the density ceiling, with cover/body/CTA roles present.
- Landing: renders clean at 360/768/1280 with a single CTA.
- Anti-generic checklist passed; contrast and focus states verified; reduced-motion honoured.

### 4. Deliver with a customization note

Hand over the file plus a short note: what the user should tweak (copy, image slots, slide count) and — whenever a visual choice didn't come from a design tool that answered — which visual choices are unverified inferences.

**PNG export (carousel):** your agent MAY screenshot each 1080×1080 slide with its own browser tooling; this repo ships no export scripts.

## Grounding ladder (when a Jinn MCP connection is present)

Climb to the highest rung your token supports; each rung is a superset of the one below.

**Rung 0 — Measured design (Brand plan and up).** If `get_token_context` returned `tier: "brand"` or `"agency"` and `get_brand_design_system` appears in `tools/list`, call `get_brand_design_system({ slug, sections: ["colors", "surfaces", "type", "buttons", "borders", "logos"] })`; the full payload runs to hundreds of KB on a rich site, so ask only for what the artifact uses. Then run Rung 1 as well; this rung adds to it.

- **Colors and surfaces** (`values.colors.tokens`, `values.surfaces`): the hexes the brand's live site actually paints, each with a `confidence`. Use them for any value the design tokens don't hold (section grounds, card fills).
- **Type** (`values.type.fonts`): the measured families and their roles (display, body, ui). Name the family in the font stack with a close local fallback; the artifact stays self-contained, so never load the measured font-file URLs.
- **Buttons and borders** (`values.buttons`, `values.borders.radiusScale`): CTA fill, text color and radius as measured, so the one CTA looks like the brand's real buttons.
- **Logos** (`values.logos.items`): measured marks include retailer and partner logos; take only the brand's own mark (by its `alt` and placement) and leave a labeled placeholder rather than hotlinking it.
- **Confidence is shown, never hidden.** List every measured value you used, with its confidence, in the customization note. A `low` value is still used (weigh it, don't drop it) but flagged "low confidence."
- When a measured value and a design token disagree, the token stays the verbatim source and the note records the disagreement, with the measured value and its confidence.
- `values: null` means the brand has never completed a measurement: say so and fall through to Rung 1. Below Brand tier the tool isn't listed: skip this rung.

**Rung 1 — Design rung (whichever design tools answer).** Call `get_token_context` for a slug, plus `get_brand_dna_public({ slug })` for voice and copy. Then call each design tool on its own and use whichever answers — one missing piece never drops the others:

- `get_brand_design_tokens({ slug })` and `get_brand_design_md({ slug })` — listed on every tier. They serve on Connected and up for every brand on your token's allowlist; a demo token reads them only for brands that opted in to public design export. Otherwise the call returns `tier_required` — the normal answer for a demo token on a brand that hasn't opted in. Don't retry: infer that piece only, label it an unverified inference in the customization note, and name the upgrade path (`data.upgrade_url`).
- `get_brand_kit({ slug })` — Brand tier and above; call it only when it appears in `tools/list`. Without it, take logo and lockup placement from DESIGN.md if it covers them, else leave a labeled logo placeholder.

Colors, type, spacing, radius, and motion come from the DTCG tokens, when they answer, **verbatim — never approximate a hex**. Logo and brand-name placement follow the kit when you have it. Where DESIGN.md conventions conflict with generic taste, **DESIGN.md wins**.

**Rung 2 — DNA-only (no design tool answered, `get_brand_dna_public` works).** Call `get_token_context` → `get_brand_dna_public({ slug })`. Derive a palette and type direction from the brand personality fields — and **label every visual choice as an unverified inference** in the customization note.

**Rung 3 — No token (brand-neutral tasteful).** Use the step-2 defaults and add an explicit **"not brand-verified"** line to the customization note.

Field → Drives — covers both the voice/copy fields and the design sources:

On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

| Source · field | Tier needed | Drives |
|----------------|-------------|--------|
| `get_brand_design_system` — colors, surfaces, type, buttons, borders, logos (measured, with confidence) | Brand | Values the tokens don't hold (grounds, card fills, button states, radius scale, font roles); confidence listed, `low` flagged; tokens win on any disagreement. |
| `get_brand_design_tokens` — color / type / spacing / radius / motion (DTCG) | Connected and up; demo: opted-in brands only | **Every CSS value, verbatim** — hexes, font stacks, spacing scale, border-radius, transitions/easing. Never round or re-mix a token. |
| `get_brand_kit` — logo, wordmark, brand name | Brand | Logo/name placement — deck cover, section header, carousel cover + CTA lockup. |
| `get_brand_design_md` — layout & usage conventions | Connected and up; demo: opted-in brands only | Grid, do/don't rules, component conventions; **overrides generic taste on any conflict.** |
| `get_brand_dna_public` — `tonalAttributes` · record `tone` | Any | Voice of any drafted copy. |
| `get_brand_dna_public` — `safeWords` · record `words_to_use` / `bannedWords` · record `words_to_avoid` | Any | Prefer / hard-filter vocabulary in drafted copy. |
| `get_brand_dna_public` — `messagingPillars` · record `message_pillars` | Any | What each slide or section reinforces. |
| `get_brand_dna_public` — `tribes` · record `customer_groups` / `painPoints` · record `pain_points` | Any | Who the artifact speaks to, and the angle. |

At Rung 1, each piece whose tool answered is byte-accurate to the brand's system: the exact hexes and real font stack from the tokens, the kit's logo lockup, the DESIGN.md grid. State the rung you reached, and which design tools answered, in the customization note so the user can see which sources it drew on.

Only the fields above exist on a public token — there is no competitor, differentiation, platform-fit, or pricing data in the projection. On the Brand plan and up, `get_brand_dna` returns the brand's recorded competitive playbook and pricing: call it only when your tool list shows it, and use that data only from that call. Otherwise don't reference it or ask for it.

## When a call fails

Read the JSON-RPC error and act (sign-in failures carry `data.code`, tool errors carry `data.kind`, a plan limit is error code `-32004`):

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"on-brand-artifact-builder"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling: a paid token is renewed there, never swapped for a demo one. Otherwise request a fresh token: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"on-brand-artifact-builder"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug [anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)). Re-add the server with the CLI form:
  ```bash
  claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
    --header "Authorization: Bearer <token>"
  ```
- **tool error, `data.kind` is `not_found`** on any brand call → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it returns.
- **`get_brand_design_md` returns `not_found` while `get_brand_dna_public` succeeds for the same slug** → that brand simply has no design-md yet (per-brand availability), **not** a wrong slug. Proceed on whichever design tools answered, fall back to the brand-neutral tasteful layout for the missing conventions, and note the gap in the customization note.
- **error code `-32004`** (the plan does not include the tool) on `get_brand_design_tokens` or `get_brand_design_md` → expected, not a bug: your token is a demo token and the brand hasn't opted in to public design export. Don't retry. Infer that piece only, say so in the customization note, and pass on `data.upgrade_url` as the upgrade path.
- **error code `-32004`** (the plan does not include the tool) on `get_brand_design_system` → your token is below Brand tier. Skip Rung 0 and run Rung 1, and pass on `data.upgrade_url` as the upgrade path.
- **No token / no connection** → drop to Rung 3. The artifact still ships in full; note it's not brand-verified, and connect Jinn to build it on the brand's DNA, and on its real tokens where its design tools answer.

## What just became possible

You can now describe a slide deck, a landing-page section, or a social carousel and get back one finished, self-contained HTML file — no build step, opens by double-click — that looks intentional instead of like a generic template. It runs standalone from a good brief, no account needed.

## Try this now

1. **Build a slide deck** — `Build a 6-slide deck pitching our per-client billing feature to freelance agency owners, content is mine to draft` → one self-contained HTML file, one viewport per slide, keyboard nav, no build step.
2. **Build a social carousel** — `Build a 5-slide Instagram carousel announcing our new feature, aimed at solo freelancers scrolling fast` → fixed 1080×1080 slides with cover, body, and CTA roles, ready to screenshot.
3. **Build a landing-page section** — `Build a landing-page section for our pricing page, one clear CTA, audience is agency owners comparison-shopping` → one responsive HTML section, clean across breakpoints, semantic markup.
4. **Connected: build it with the brand's real design tokens** *(requires a Jinn token)* — `Build this deck using our actual brand colors, fonts, and logo, not a guess` → the same artifact grounded in the brand's DNA; every hex and font stack pulled verbatim from its design tokens where they answer (Connected and up; on a demo token, only brands that opted in to public design export), and logo placement from its kit on the Brand tier.

## Compounds with

- `launch-positioning` — the brief this artifact turns into a deck or section, so the artifact says something load-bearing instead of just looking good.
- `storyboard-from-dna` — sequences the narrative first; this then renders it as the finished, self-contained file.

---

*Grounding + three-state contract by Jinn. MIT.*
