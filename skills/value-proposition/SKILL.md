---
name: value-proposition
description: "Finished value statements a marketer can paste or hand to a rep today: one positioning told to each customer group, buyer or channel (homepage, online store, marketplace listing, shelf tag, email, ad, sales or wholesale pitch), complete and ready to paste. Use when the positioning is set and each audience or channel needs its own words. For the whole messaging framework, use messaging-framework; for the brand file writers start from, use product-truth-sheet; for versions built to test against each other, use messaging-ab-tester. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Value Proposition

Deliverable: **finished value statements a marketer can paste or hand to a rep today.** The positioning they all tell, then the copy for every audience or channel in the ask, as full and as specific as a good assistant holding the brand's whole record would write it. The ask sets the shape; where it is silent, write what a working version for that place needs (a store page or listing can carry a headline and a few benefit lines, a shelf tag is one full line). There is no fixed template.

Works in full with no Jinn connection: write from the positioning, product facts and audiences the customer pastes or links. Connected, the brand's own record supplies all of them, so you never stop to ask.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

Not this skill: building the positioning itself (`launch-positioning`, `positioning-one-pager`), a whole landing page (`landing-page-copy`), a counted ad set (`ad-copy-variants`), auditing messaging that exists (`positioning-audit`).

## Procedure

### 1. Pull the whole record first

Before writing a word, gather every fact that bears on the ask. Connected: read the tool list and call each of these when listed, in order: `get_token_context` (the slug), `get_brand_dna_public` with `{ "slug" }`, `brief_task` with `{ "slug", "task": "<the ask>", "format": "value proposition statements", "audience": "<the groups or channels>" }`, `get_brand_products({ slug })`, `get_brand_guidelines({ slug })`, and `search_assets` when a statement goes on a page or ad. Take:

On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

- **The positioning:** the customer's own, word for word, when they give one; otherwise the record's `positioningWedge` · record `positioning`, as the brand says it. Every statement tells this line.
- **The audiences:** the brand's own groups from `tribes` · record `customer_groups`, `demographicSpectrum` · record `demographic_spectrum` and `painPoints` · record `pain_points`, with the words they use for the problem. Call each group by a plain, human name.
- **The proof:** every figure and benefit the brand states that an audience weighs, from each product's record (its name, `heroIngredients`, `certificationsClaims`, the notes' `review_themes_positive`) and from the brand's own `messagingPillars` · record `message_pillars` and `mission` · record `mission`.
- **The rules:** `tonalAttributes` · record `tone`, `safeWords` · record `words_to_use`, `bannedWords` · record `words_to_avoid`, `slangPolicy` · record `slang_policy`, `formattingConstraints` · record `writing_rules`, the guidelines' dos and don'ts, `brief_task`'s `do` and `dont` lines, and each product's `flagged_claims_to_soften` and `required_disclaimers`. A required disclaimer or legal line from the record goes in word for word wherever this skill places it and is exempt from the banned-words check; when it holds a banned word, say so in one line of the check list, outside its line limit. When `brief_task`'s advice disagrees with this skill's rules on facts, claims, prices, quotes or proof, this skill's rules win, and the disagreement goes in the check list in one line, outside its line limit.

Not connected: take the same four from what the customer pasted, and write; ask nothing first.

### 2. Write it in full

Do the job exactly as fully as a good assistant with that record would, using everything in it that bears on the ask: the brand's positioning line, its real numbers, the benefits it supports, its voice. Each statement says who it is for, what they get in their words, and the fact that makes it true, in a voice a person would enjoy reading. The answer is never shorter, less specific or less finished than the record alone would give. Where the customer named audiences, a format, a length or a tone, follow it exactly: their limit wins over fullness, and you count words before handing over.

Never invent: a fact not in the record or the customer's message is left out or put on the check list, never written into the work as a blank, a bracket or a guess. When the record gives one figure two ways, use the named product's own figure or the range the brand states, and list it to check.

### 3. What an expert would not miss

- **One positioning, a different way in for each reader.** Every statement carries the positioning's promise and keeps the customer's own key phrase; none promises more. No two are the same sentence with the audience swapped: lead with what that reader weighs (a shopper the moment of use, a parent what they can defend, a stocking buyer why it sells again and what it needs on shelf, a payer cost and time) in the channel's register (a shelf tag is read in a glance, a listing leads with what people search for, a buyer email makes the case, an ad leads with the hook).
- **Say the benefit the record supports, in its approved words.** Dropping a supported benefit makes the copy flat; stating it more strongly than the record allows makes it unusable. Use the softened wording the product notes give, and put each required disclaimer once, word for word, at the foot. When the customer asks for soft claims, sell on taste, ingredients, figures and the moment of use.
- **A value statement is the reason to choose it, not the catalogue.** Prices, subscription terms, discounts, pack counts and lists of flavours or variants stay out of the statement itself; a store or listing channel may carry them on a separate offer line under it. Name a variant only when it makes the point, never one the record says is out of stock.

### 4. Hand it over

The work first, each piece headed by its audience or channel in plain words, with no internal labels (pillar, tribe, wedge). Then one line on any choice made where the ask was silent. Then **Check before you use this**, at most five lines, one fact each: a figure the record gives two ways, a claim that needs its approved wording, an audience you assumed. No method, no scores, no closing question. Every rule here still applies after a follow-up.

## When a call fails

Everything still ships from what you have. Sign-in failures carry `data.code`, tool errors `data.kind`, a plan limit is error code `-32004`.

- **No token:** mint a free one with `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"value-proposition"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.
- **`token_expired`:** if it carries `data.renewal_url`, give the user that link and stop calling; only a demo token is re-minted, with the curl above.
- **`token_malformed`:** the agent sent `${JINN_MCP_TOKEN}` literally ([anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)); re-add with `claude mcp add --transport http jinn https://app.jinn.works/api/mcp --header "Authorization: Bearer <token>"`.
- **`not_found`:** use a slug from `get_token_context`. **`rate_limited`** on `brief_task`: skip it. **`-32004`** or a tool not listed: skip that step and pass on `data.upgrade_url` when present.
- **No connection:** write from what the customer shared, and say so in one line.

## Compounds with

`launch-positioning` sets the positioning first; `buyer-persona-generator` builds the people; `landing-page-copy` turns the homepage statement into a page; `messaging-ab-tester` plans a test of the versions.

---

*Grounding + three-state contract by Jinn. MIT.*

## What just became possible

You can hand over one positioning and get back the words for every audience and channel that needs it: the person who uses it, the one who pays, the one who approves, the homepage, the sales email, the deck. Each statement leads with what that audience cares about, says what makes it true, and still says the same thing as the rest. Nothing is invented, and any statement that drifts from the positioning is caught before you see it. It runs the moment it's installed, no account needed.

## Try this now

1. **One statement per buyer** — `Our positioning: for small accounting firms that lose hours chasing client documents, Filedrop is a client portal that collects and sorts the documents for them, instead of email threads and shared drives. Write value statements for a solo accountant, a firm of 20, and the office manager who runs client onboarding.` → the core on one line, then three blocks, each leading with a different thing that person cares about.
2. **One positioning, four channels** — `Adapt this for our homepage hero, a LinkedIn ad, a sales email opener and a 30-second pitch: we're a meal kit for people who live alone, every portion sized for one, no leftovers.` → four pieces, each in its channel's shape, the ad lines counted.
3. **Versions to test** — `Give me three versions of our value prop to test on the pricing page. We make a standing desk mat, 20mm thick, with a 60-night trial.` → three versions that each bet on a different reason to buy, with a line on what each one tests.
4. **Connected: statements from the brand's record** *(requires a Connected brand on Jinn)* — `Write value statements for each of our audiences from our Jinn record.` → one block per audience the record names, built on the recorded edge, product facts from the product record, and a line on what the record did not know.
