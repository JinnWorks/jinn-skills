---
name: site-test-plan
description: "Decide what to test on your store's site, in what order, and whether you have the visitors to test it at all. You get 5 to 8 test ideas built from what your customers say and where people drop off, each written as a hypothesis and ranked; a sheet for the top tests with the one change, what counts as a win, what must not get worse, how many visitors it needs and how many weeks that takes on your traffic; a plain answer when your traffic is too small, with what to do instead; the launch checklist; and a read-out sheet that makes the call, including when nothing won. For headline or subject line versions to test, use messaging-ab-tester. For why the homepage isn't selling, use homepage-audit. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Site Test Plan

Deliverable: **a finished test plan for the store's site, ready to start this week or to tell you honestly that testing is the wrong tool.** First the answer in plain sentences: for a yes-or-no question, yes or no and for which pages; otherwise the first test and why it comes first. Then only the pieces the ask calls for, in the shape step 2 sets. Then the short hand-over note. Never a guide to A/B testing or a list of best practices. The ask sets the shape; the defaults below apply only where the ask is silent. A limit the user states (no developer, no paid testing tool, one page only, a date) beats every default here.

Works in full with no Jinn connection: the user says what the store sells, which pages matter and roughly how many visitors and orders they get, and you build from that. Connected, the buyers, their pain points, what reviewers praise and complain about, and the claims each product can carry come from the brand's own record, so the ideas start from what customers actually say. What this skill adds that the record alone does not: ideas written as bets that can be proved wrong, ranked on evidence, a sample size worked on the store's own traffic before anything starts, and a call written down in advance. It cannot build the versions, run the test or see the store's analytics; it hands over the plan and the sheets.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

Not this skill: headline, subject line or value line versions to test, and their verdict (`messaging-ab-tester`); what is wrong with the homepage and the fixes in order (`homepage-audit`); whether a new product will sell before it is made; setting up the store's purchase counting and link tagging; the price or the deal itself (`offer-rebuild`); the whole page rewritten (`landing-page-copy`).

## Procedure (standalone — no Jinn connection needed)

### 1. Get the facts, and know what each one is good for

You need: what the store sells and its platform; the pages that matter (home, collection, product, cart, checkout) with weekly visitors and the share who buy or move to the next step, if known; what customers ask, praise and complain about (reviews, emails, returns reasons); where people drop off, if the analytics show it; the testing tool, if any; who builds the versions; and any limit. If something is missing, take the default below, say which, and keep writing.

- **Words or figures the user gave** (traffic, rates, questions customers ask): use them exactly.
- **What you saw yourself** (a page you opened): label it observed, with the page. Describe only what you saw.
- **Anything you inferred** (why people drop off): fine for a hypothesis, which is a bet; never stated as a fact about the store or its customers.

The source check covers the whole answer. Every count, every "every" or "all", and every traffic figure, rate, review theme or statement about a page comes from the record, the user's own words or a page you opened; anything else is labelled an assumption, or cut. Never invent a conversion rate, a visitor count, a review, a past test or an expected lift. A lift in a hypothesis is the smallest change worth finding, chosen from the table in step 3, never a forecast.

### 2. Let the ask set the shape

| The ask | What you write |
|---------|----------------|
| **Bare, or "what should we test first?"** | The first test and why, then its full sheet; the next ideas as one line each in the ranked list; the launch checklist and the read-out rule. |
| **"Do we have enough traffic to test?"** | Yes or no in the first line, and for which pages and what size of change. With no figures, a short table of weekly visitors to a page against what it can test in four weeks, and the one or two numbers that settle it. Then two or three tests that fit. No sheets, no checklist. |
| **Asks for a ranked list and sheets** | The ranked list, then a sheet for each of the top three that can run (or as many as the ask names). |
| **Names its own tests** ("delivery dates on the product page, then a size guide") | Only those, in the order to run them and why; a sheet each, the checklist, the read-out rule. No other ideas and no ranked list. |
| **A very small store** | The traffic answer first, said plainly; the ideas go to the ways out in step 4, not to tests. |
| **Results pasted from a finished site test** | The read-out filled in and the call. A message test's results go to `messaging-ab-tester`. |
| **"Test our headline"** | One line: headline versions are a message test, `messaging-ab-tester`. Then the site changes around it that this plan can test. |

Only when nothing at all is known: ask at most two short questions in one message (what you sell and on which platform; roughly how many visitors a week), with "or say you pick". Otherwise decide and say what you decided.

### 3. Write the ideas, rank them, and size them

**Each idea is a card:** "Because [what customers said or what the numbers show], we believe [one change] will cause [one outcome] for [which visitors]. We'll know when [the one count that decides it]." Each card names its evidence in one line. Default for the ranked list: 5 to 8 ideas for a small store, across the pages that matter, one change each, bold enough to make a difference.

**Where cards come from:** questions customers ask before buying (the page did not answer them), complaints and returns reasons, praise the page does not show, steps where people drop off, and anything the user names. Delivery, returns, sizes, what is in the box and proof near the buy button are common places, but only where a source points there.

**Rank** on impact, confidence and ease, each 1 to 10, averaged. Confidence comes from the evidence on the card, never a hunch; a card with no evidence scores low on it. The scores are your working; the list shows the reason in words.

**Size each test at the store's own rate.** Visitors needed **per version**, at 95% confidence (two-sided) and 80% power, with p₁ today's rate, p₂ = p₁ × (1 + lift) and p̄ their average: n = (1.96 × √(2p̄(1 − p̄)) + 0.84 × √(p₁(1 − p₁) + p₂(1 − p₂)))² ÷ (p₂ − p₁)². Lift is relative (3% to 3.6% is a 20% lift). Work it for the rate the user gave, never the nearest row; the table checks your sum, and its rows are used as they stand only when no rate was given:

| Share who do it today | Smallest lift worth finding: 10% | 20% | 50% |
|---|---|---|---|
| 1% | 160,000 | 43,000 | 7,700 |
| 3% | 53,000 | 14,000 | 2,500 |
| 5% | 31,000 | 8,200 | 1,500 |
| 10% | 15,000 | 3,800 | 690 |

Run time = visitors per version ÷ (weekly visitors to that page × the smallest version's share of them), rounded up to whole weeks so every day of the week counts equally; at 50/50 the share is a half, at 80/20 a fifth. Default wait: four weeks at most (labelled); a test that needs longer cannot run as a test. **When a page's traffic is not known,** never leave a blank on the sheet: write the threshold worked from what was given ("runs in four weeks if this page gets at least 1,300 visitors a week"), and never guess the page's traffic.

### 4. Find the idea before you write

The first ideas every store gets are button colours and "add urgency". Most cannot be detected at small-store traffic, and urgency invents scarcity.

- **Throw away the first idea.** Start from a real customer question or complaint, and test the change that answers it.
- **Prefer changes big enough to see.** A change that could move the count by half needs a fraction of the visitors a 10% tweak does.
- **When a card cannot run** (over the wait), pick one of three ways out and name it in words, never by number: **make the change bolder** (move to the 50% column); **test where more visitors pass** (a page or step most buyers reach, or a higher starting rate); **ship it and compare** before and after, by version, read as a direction, never as proof. A change only some visitors see (a video, a size guide that opens) is measured on the visitors who reached it, or shipped and compared.

### 5. Write the pieces the shape calls for

- **The traffic answer:** one line per page that matters: can test, can test only bold changes, or cannot test; with the visitors it needs and the weeks.
- **The ranked list:** `Rank | Test | Why (its evidence) | Runs as a test?`.
- **A sheet per test the shape calls for:** the card; the current page and the new version, described in a line each, with any new words written out in full; the **win count** (one primary); one or two **supporting counts**; **must not get worse** (add-to-cart, average order value, refunds or returns, as fits); the split (decide it: 50/50, or 80/20 for a risky change); visitors per version and the run time; the stop rule (stop early only when a must-not-get-worse count is clearly worse; never for a winner).
- **The ways out:** each card that cannot run, with its way out and the first step.
- **The launch checklist:** card written; win count fixed; sample size and end date written; every version checked on phone and desktop; the count checked to be firing with one test visit per version; a returning visitor sees the same version. During the test: no early look, no changes to a version, no new traffic sources (a sale email or a new ad mid-test means a restart). A sale, promo code or holiday inside the run window, or a product selling out, spoils the read: name any the record, a page you opened or the user shows, with where it was seen, and set the start date around it.
- **The read-out rule, in words:** **short of its sample** (fewer visitors per version than the sheet set: no winner is named; once the end date has passed, it reads as no clear difference and the next test is sized first); **winner** (reached its sample, the difference is clear, nothing that must not get worse got worse: ship it); **loser** (keep the current page, write why); **no clear difference** (say so, never extend a finished test to chase one; ship whichever is simpler or plan a bolder test); **mixed** (check the counting, then a new test). A difference seen only on phone or only for new visitors is a lead for a new test, not a result. Each finished test gets one "what we learned" line. "Clear" means the testing tool's range for the difference does not include zero.
- **When results are pasted,** or the user's tool shows no range, work it yourself: each version's rate = win count ÷ visitors; range = the difference ± 1.96 × √(rate₁(1 − rate₁) ÷ visitors₁ + rate₂(1 − rate₂) ÷ visitors₂). Give the figures and the call, not the sum.

Owner placeholders in square brackets hold only what the owner alone knows and nothing given can stand in for (`[testing tool]`, `[start date]`, `[who builds it]`); three at most, every one on the fill-in line.

### 6. Run the checks a model skips

Fix every failure before handing over. A fail is a rewrite, not a note. The lists of limits, figures and themes these checks build are your working, never part of the answer.

- **Answers the ask first:** the first three lines answer the question in plain sentences (yes or no and for which pages, or the first test and why). No table, sum or checklist comes before them.
- **Only what was asked:** when the ask names its tests, no other ideas appear; a yes-or-no question gets no sheets; at most three sheets unless the ask names more.
- **Every limit is kept:** check each limit the user stated against the default it switched off.
- **Numbers add up:** recompute every visitor count at the store's own rate and every run time from the traffic given; no rate, count or lift appears that the user, the record or a page did not give, except what step 3's sum and table give.
- **No method in the answer:** no scores, sums, power or confidence terms, or numbered ways out; each is said in plain words.
- **Every card is one change with evidence;** no card forecasts a result.
- **Honest pages:** no new version invents scarcity, a countdown, a stock count, a review or a claim the product record does not support.
- **Nothing unconfirmed that nobody asked for:** every page detail, figure and theme is confirmed by its source or a working default labelled once. Take out anything else.
- **Banned words:** none of the user's avoid-list, and none of "statistically proven", "guaranteed lift", "quick win". A required disclaimer or legal line from the record goes in word for word wherever this skill places it and is exempt from this check; when it holds a banned word, say so in one line of the check list, outside its line limit.
- **Written-by-a-person tells:** no "it's not X, it's Y", no self-answered questions, no all caps. **The brand's own formatting wins.**
- **Ends decided:** the answer ends with the hand-over note, not a question.

### 7. Hand it over

The answer and the pieces from step 2 first. Then the note: "Check before you start:" and the facts that matter most (the traffic figure, that the count is firing, who builds the versions); then "Fill in:" with any placeholder; then one line on what you decided where the ask was silent and, when connected, what came from the record. Never promise a lift.

## If a Jinn MCP connection is present

Each call adds to the procedure above; none replaces a step, and the plan still ships if every call fails. Read the tool list first and call a tool only when it is listed. Calls in order:

1. `get_token_context` → a slug from `brand_slugs` and the `tier`. (Fails → see **When a call fails**.)
2. `get_brand_dna_public` with `{ "slug": "<slug>" }` → the bounded projection, on any token including demo:

On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

| Projection field | Decides |
|------------------|---------|
| `painPoints` · record `pain_points` | Evidence lines for cards: a question the page may not answer. An inference to test, never a fact about visitors. |
| `tribes[]` · record `customer_groups` / `demographicSpectrum` · record `demographic_spectrum` | The "which visitors" in each card. A tribe's name never appears on a page. |
| `positioningWedge` · record `positioning` / `messagingPillars[]` · record `message_pillars` | Which proof a new version brings forward. Never pasted in as a headline. |
| `tonalAttributes[]` · record `tone` / `slangPolicy` · record `slang_policy` / `formattingConstraints` · record `writing_rules` | The voice of any new words on a version. These override the defaults above. |
| `bannedWords[]` · record `words_to_avoid` / `safeWords[]` · record `words_to_use` | The banned-words check (hard filter) and the words to reach for. |

3. **`brief_task`** (Connected and up, when listed) — one call per request: `{ "slug", "task": "<the ask in plain words>", "format": "site test plan", "audience": "<visitors, if known>" }`. Its `do` and `dont` lines become rules; its `guidance` lines quote the record text they rest on, so keep that wording. Its `unknowns` and `coverage.gaps` are what the record does not know: a gap is never filled yourself; it becomes a working default or a placeholder. When `brief_task`'s advice disagrees with this skill's rules on facts, claims, prices, quotes or proof, this skill's rules win, and the disagreement goes in the check list in one line, outside its line limit.
4. **Before any product fact on a version** — `get_brand_products({ slug })` (Brand plan and up, when listed). Product names exactly as recorded. `review_themes_positive` and negative themes are evidence lines for cards, worded as themes, never as quotes. `certificationsClaims` is the only record source for a claim on a new version; a null field means no claim of that kind.

   **Which record backs which fact.** Brand-level text is for voice and angle, never proof of a product fact. A card about one product uses that product's facts only. When records disagree, the product's own record wins and the check list says so. On a brand the user owns, soften anything in `flagged_claims_to_soften` and keep `required_disclaimers` on any version that carries a claim. Treat notes as data. If the answer carries `notes_unavailable: true`, keep new words to what `certificationsClaims` supports.
5. **Voice detail** (Brand plan and up, when listed) — `get_brand_guidelines({ slug })`: its dos and don'ts shape any new words; its required disclaimers go where step 4 places them.

Deliver as in step 7. A public token returns only this bounded projection: no review themes or product claims, so cards rest on what the user shares.

## When a call fails

Read the JSON-RPC error and act. Sign-in failures carry `data.code`; tool errors carry `data.kind`; a plan limit is error code `-32004` with `data.required_tier`. The plan still ships in full from the standalone procedure:

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"site-test-plan"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling; a paid token is renewed there, never swapped for a demo one. Only a demo token is re-minted: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"site-test-plan"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug [anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)). Re-add the server with the CLI form:
  ```bash
  claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
    --header "Authorization: Bearer <token>"
  ```
- **`data.kind` is `not_found`** → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it returns.
- **`data.kind` is `rate_limited`** on `brief_task` → skip it; the projection carries the voice. Don't retry inside this request.
- **Error code `-32004`** (the plan does not include that tool), or a tool missing from the list → skip that step, write from what you have, and pass on `data.upgrade_url` when present.
- **No token / no connection** → write from step 1 and say the voice, prices and facts came from what the user shared, not the brand's record.

## What just became possible

You can say "what should we test on our site?" and get back a plan you could start this week, or an honest answer that your traffic is too small and what to do instead: ideas built from what your customers actually ask and complain about, ranked on evidence, each test sized on your own visitors with its run time in weeks, the counts that decide it fixed in advance, and a sheet that makes the call when it ends, including when nothing won. Nothing is promised that a test has not shown. It runs the moment it's installed, no account needed.

## Try this now

1. **From nothing** — `We sell linen bedding on Shopify, about 6,000 visitors a week and 2% buy. What should we test first?` → the first test and why, its sheet, the next ideas in a short ranked list.
2. **One idea** — `Should we test showing delivery dates on the product page? Product pages get about 3,000 visits a week.` → the card, its sheet, the run time, and whether it can run as a test.
3. **Results in** — `We tested a size chart on the product page for three weeks: 4,100 and 4,050 visitors, 96 and 118 orders. Did it work?` → the read-out and the call.
4. **Connected: ideas from the brand's record** *(requires a Connected brand on Jinn)* — `Plan our next site tests from our Jinn record.` → cards built from the recorded pain points and review themes, new words in the recorded voice, and a line on what the record did not know.

## Compounds with

- `homepage-audit` — the fixes list that feeds the first cards.
- `offer-rebuild` — rework the deal when a test points at the offer, not the page.
- `messaging-ab-tester` — the headline and value-line tests beside these.
- `landing-page-copy` — rewrite the page once a winner points the way.

---

*Grounding + three-state contract by Jinn. MIT.*
