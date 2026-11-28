---
name: know-your-brand-dna
description: "See what Jinn knows about your brand and confirm your connection works: a plain readback of the brand's Jinn Brand DNA (identity, voice, positioning angle, and strategy layer) plus your token's plan and reachable brands. Use this first, right after connecting to Jinn, to verify the token and see what the other skills will ground on. For wiring the brand into a project so every session starts with it, use brand-context-injector. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Know Your Brand DNA

This skill does two jobs: it's the **connection smoke test** for Jinn's MCP gateway, and it's the **orientation** for every other skill in this repo — it shows you exactly what Brand DNA the connected skills will read.

Deliverable: **a verified connection plus a plain-language readback** of one brand's DNA — your token's plan and reachable brands, then who the brand is, its angle, its voice rules, its audience, and what it leads with.

Unlike the other skills, this one reads a brand's live DNA record, so it needs a Jinn connection — without one there is nothing to read. If you're not connected yet, follow the README's "Connect to Jinn" section first.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

## Procedure

### 1. Confirm the token and see your brands

Call `get_token_context`. It returns your token's own context:

```
{ "audience": "public",
  "tier": "demo",
  "subscription_status": "none",
  "scopes": ["read"],
  "brand_slugs": ["paleo-pro", "bloombelly", "better-weather"],
  "expires_at": "2026-07-05T01:00:00Z",
  "key_prefix": "jm123456" }
```

- `brand_slugs` — the brands you can read (canonical slugs). These are the slugs you pass to `get_brand_dna_public` and to every other skill.
- `expires_at` — when a demo token lapses (null = never). If it's close, request a fresh one.
- `tier` — your plan. It decides which tools appear in `tools/list`; each tier reaches everything the one below it does:
  - `demo` — the free token: the showcase brands only, as the bounded DNA projection, plus `get_brand_design_tokens` / `get_brand_design_md` where the brand has opted in to public design export.
  - `connected` — your own brand: the bounded projection, plus `ask_brand`, `get_brand_design_tokens` and `get_brand_design_md`.
  - `brand` — adds the full DNA (`get_brand_dna`), the brand kit, per-product detail, and the measured design system.
  - `agency` — the top of the ladder; everything Brand reaches.
- `audience` — always `"public"` for a customer token. It isn't your plan; read `tier` for that.
- `subscription_status` — `none` for a demo, trial, or comp token; otherwise your live subscription state (for example `active` or `past_due`). If it's `past_due`, or `grace_warning` is `true`, tell the user their payment needs attention and give them the `renewal_url` from the same response.

If this call fails, jump to **When a call fails** below — the connection isn't live yet.

### 2. Read a brand's DNA

For a slug from step 1, call `get_brand_dna_public` with `{ "slug": "<slug>" }`. You get the bounded projection:

| Projection field | What it is |
|------------------|-----------|
| `brandName`, `officialName`, `industryCategory` | Identity |
| `mission`, `foundingStory`, `coreValues` | Story + values |
| `archetype`, `secondaryArchetype`, `demographicSpectrum` | Positioning of the brand + who it's for |
| `positioningWedge`, `brandEnemy` | The angle: how it wins, what it's against |
| `tonalAttributes`, `safeWords`, `bannedWords`, `slangPolicy`, `formattingConstraints` | Voice |
| `messagingPillars`, `painPoints`, `tribes` | The strategy layer |

### 3. Explain it back

Summarize the projection in plain language, in this order, so the user can sanity-check it and see what the other skills will use:

1. **Who this brand is** — one sentence from `brandName` + `industryCategory` + `mission`.
2. **The angle** — `positioningWedge` and `brandEnemy` in the brand's own framing.
3. **How it should sound** — the top `tonalAttributes`, and the hard rule: never use `bannedWords`.
4. **Who it's for** — `tribes` (by name) and the sharpest `painPoints`.
5. **What it leads with** — the `messagingPillars`, highest-allocation first.

End with: "Connection verified. Any skill in this repo will now ground on **`<brandName>`** when you pass `slug: <slug>`."

## What you will NOT see (and why)

The public projection deliberately omits competitor names + threat levels, the differentiation matrix, vulnerability windows, competitive intelligence, platform-fit scoring, and pricing, at every tier. The full canonical DNA — including product and commercial fields and the competitive playbook — is `get_brand_dna`, which only appears in `tools/list` at Brand tier and up. Below that, asking for those fields gets you nothing beyond the projection — that's the boundary working, not a bug.

## When a call fails

Read the JSON-RPC error and act (sign-in failures carry `data.code`, tool errors carry `data.kind`, a plan limit is error code `-32004`):

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"know-your-brand-dna"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling: a paid token is renewed there, never swapped for a demo one. Otherwise your demo token lapsed. Request a new one: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"know-your-brand-dna"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug #51581). Re-add the server with the CLI `--header` form from the README.
- **`token_revoked`** / **`token_invalid`** → request a fresh demo token.
- **tool error, `data.kind` is `not_found`** on `get_brand_dna_public` → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it lists.
- **No response / connection refused** → the MCP server isn't wired. Re-check `.mcp.json` (URL `https://app.jinn.works/api/mcp`) and that the `Authorization: Bearer` header is set.

## What just became possible

Once you're connected to Jinn, you can read a brand's real Brand DNA back in plain language — who it is, how it wins, how it should sound, and who it's for — and confirm in the same step that your token actually works. It's the orientation for every other skill in this repo: it shows you the exact fields the connected skills will read, so nothing downstream is a guess. This one reads a brand's live DNA record, so it needs a Jinn connection — without one there is nothing to read, and every prompt below needs a live token (a free demo token is enough; see the README's "Connect to Jinn").

## Try this now

Every prompt here needs a token because the skill does nothing without one — a free demo token works.

1. **Verify the connection and list your brands** *(requires a Jinn token)* — `Check my Jinn connection and list the brands my token can read.` → your token's context: the brand slugs you can read, when the token expires, your plan (`tier`) and what it reaches, and a renewal link if a payment is past due — the smoke test that proves the wiring is live.
2. **Read a brand's DNA back in plain language** *(requires a Jinn token)* — `Read one of my connected brands' Brand DNA back to me — identity, positioning angle, voice, and who it's for.` → a plain-language summary of the bounded public projection: who the brand is, its angle and what it's against, its voice rules, its audience, and what it leads with.
3. **See the voice layer on its own** *(requires a Jinn token)* — `For my connected brand, what are its tonal attributes and which words are banned?` → just the voice fields — the tonal attributes to write in and the hard banned-word list — so you can see exactly what the voice skills will enforce.
4. **See the public boundary — what's included and what isn't** *(requires a Jinn token)* — `Show me what the public Brand DNA does and doesn't include for my connected brand.` → the fields the public projection carries, plus a plain statement of what it deliberately withholds (competitor intel, the differentiation matrix, pricing) and why that's the boundary working, not a gap.

## Compounds with

- `brand-context-injector` — wires a brand's Jinn connection into a project once; run this skill right after to confirm the token works and see what got wired.
- `brand-voice-checker` — enforces the same tonal-attribute and banned-word fields this skill shows you, so read the voice layer here first.
- `on-brand-artifact-builder` — grounds its design assets on the same Brand DNA; this skill confirms that DNA is reachable before you build against it.

---

*Grounding + three-state contract by Jinn. MIT.*
