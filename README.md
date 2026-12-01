# Jinn Skills

115 open, MIT-licensed marketing skills for AI agents (Claude Code, Codex, Cursor). Each skill produces a complete, client-ready deliverable **on its own** — and gets sharper when you connect it to Jinn's Brand DNA over MCP, drawing on a real brand's recorded positioning, voice, and strategy.

- **Standalone:** a complete, client-ready deliverable from the skill's own procedure.
- **Connected (Jinn MCP):** the same deliverable, anchored to a brand's actual positioning wedge, banned words, audience tribes, and messaging pillars.

The difference is the point. A positioning brief from the skill's own method is sharp and defensible; one written against a brand's real competitive wedge and enemy is unmistakably *theirs*.

## Start here

1. **Sign in to Jinn** at [app.jinn.works/settings/agents](https://app.jinn.works/settings/agents).
2. **Copy the setup prompt** from that page and paste it into Claude Code, Codex, Cursor or another agent. Your agent connects Jinn and asks before it creates or edits any file.
3. **Install the skills:**

   ```bash
   npx skills add JinnWorks/jinn-skills
   ```

Using Claude? Add Jinn from [Claude's connector directory](https://claude.ai/directory/jinn) and sign in with Jinn. Nothing to paste.

Every skill also runs with no account. Skip to [Install](#install).

<!-- measured-activation:start -->
## Measured activation — 97.3% top-1

A skill only helps if your agent picks the right one when you ask. We benchmark exactly that: 175 realistic marketing requests, shown to three frontier Claude models (Haiku, Sonnet, Opus) three times each — 1575 trials — with only the catalog's names and descriptions to go on, the same view your agent gets.

**Result: the correct skill ranked first in 97.3% of successfully-parsed calls — every model, all 59 skills.** 452 of 1575 calls (28.7%) returned a malformed tool call and are excluded from the accuracy denominator; they are reported in full in the results file. The benchmark measures routing (the right skill fires), not output quality. Harness, prompts, and full results are in this repo — run it yourself: [`benchmarks/`](./benchmarks/), latest report [`benchmarks/router/results/2026-08-15-deep-59.md`](./benchmarks/router/results/2026-08-15-deep-59.md).
<!-- measured-activation:end -->

> **About this figure.** It was measured on 2026-08-15, on the 59 skills then in the catalog. The catalog now has 115 skills and many descriptions have been rewritten since, so the figure describes that earlier catalog. A re-run on the full catalog is pending; this block will be regenerated from it.

## Skills

| Skill | Deliverable |
|-------|-------------|
| `launch-positioning` | A positioning brief: one-liner, wedge, enemy, proof pillars |
| `campaign-brief` | A campaign brief: audience, message, channels, hooks |
| `brand-guardrails-review` | A red-line review of copy against brand voice + banned words |
| `social-posts` | Finished on-voice social posts: LinkedIn posts, X posts and threads, or a small set with a blog intro, shaped by the ask |
| `ad-copy-variants` | Ad-copy variants (headlines/primary text) per platform |
| `email-sequence` | A lifecycle email sequence (welcome / nurture / launch) |
| `brand-messaging-audit` | An audit of existing messaging vs the brand's strategy |
| `competitor-positioning-map` | A positioning map + white-space analysis |
| `product-launch-playbook` | A launch playbook: phases, assets, sequencing |
| `know-your-brand-dna` | Reads your connected Brand DNA back to you (onboarding + connection smoke test) |
| `customer-story-builder` | A customer story/case study: quantified before-after, reusable pull-quotes |
| `outbound-message-writer` | Signal-based first-touch outreach (cold email / LinkedIn) that earns a reply |
| `buyer-persona-generator` | A buyer persona: goals, pains, objections, and the message that lands |
| `seo-content-brief` | An SEO content brief: intent, keywords, outline, and on-voice angle |
| `battlecard-generator` | A sales battlecard: win/lose/close framing against a named competitor |
| `messaging-ab-tester` | A/B message variants with a hypothesis and what each one tests |
| `on-brand-artifact-builder` | One self-contained HTML artifact: slide deck, landing section, or 1080×1080 carousel |
| `content-rotation` | A posting plan across your properties: 7-day mix, next-post pick, or overdue audit — feeds `social-posts` |
| `marketing-decision` | A triaged marketing call — 6–8 questions, a clear decision, and a revisit date |
| `ai-visibility-snapshot` | A hand-run AI-visibility audit: buyer-intent queries, scored appearance record across assistants |
| `brand-voice-checker` | An on-brand score for pasted copy: generic-AI tells quoted + fixed, banned-word hits |
| `llms-txt-generator` | A spec-compliant llms.txt: the AI-discovery manifest, built from what the site states publicly |
| `agent-access-checker` | An access audit: per-crawler robots.txt verdict, llms.txt structural check, ranked crawlability fixes |
| `brand-fact-checker` | An AI-belief audit: what assistants claim about a brand vs reality, classified and traced, with a correction plan |
| `claim-provenance-checker` | A claim-by-claim scorecard for your own strategy/marketing copy: type, what would verify it, evidence-only rewrite |
| `query-fanout-explorer` | A query coverage map: the 8-15 sub-queries engines decompose one buyer question into, with variants |
| `social-listening-brief` | A social-listening brief: multi-platform engagement sweep, comment-mined findings, ranked angles, limits stated |
| `citability-checker` | A 0-100 citability score for one piece: extractable answers, sourced claims, structure, entity clarity |
| `community-value-planner` | A value-first community map: where to genuinely help on Reddit/forums, disclosure required, never astroturf |
| `citation-source-mapper` | A citation source map: domains AI engines cite in your category, classified, checked for brand presence, ranked by leverage |
| `topical-authority-mapper` | A topical authority map: cluster inventory, depth score per cluster, category gap read, and a deepen-before-widen build order |
| `content-atomizer` | Platform-shaped derivatives (LinkedIn, X, newsletter, carousel, video script, blog recap) pulled from one long-form source, video links included |
| `calendar-planner` | A 30-day content calendar from one positioning line: derived themes, platform mix, batching guidance, and a sustainability check |
| `content-cadence-grader` | A cadence grade for a public posting history: frequency, variance, streaks/gaps, format mix, plus a same-metric competitor gap read |
| `hook-and-lede-writer` | 10 scored hook-and-lede pairs for one topic and audience, framework-tagged, checked against what the content actually earns |
| `aeo-formatter` | A rewritten page built for answer-engine extraction: answer-first sections, definition blocks, sourced claims, schema recs, plus a change log |
| `topic-gap-analyzer` | A ranked topic gap list: subjects 2-3 named competitors cluster content around that your site doesn't, scored by strategic weight |
| `programmatic-seo-planner` | A page-set plan: pattern-viability verdict, data-source audit, worked template with a uniqueness floor, rollout plan with kill criteria — refuses thin keyword-swap sets |
| `review-to-adcopy` | A hook-angle brief: pain themes mined from a competitor's reviews, quote-sourced and scored, ready for `ad-copy-variants` |
| `ad-teardown` | A hook/angle/CTA/format teardown scorecard for one ad or a competitor's ad library, plus a steal/avoid verdict |
| `swipe-brief-builder` | A creative brief merged from 3 reference ads: concept, visual direction, copy angle, format, CTA |
| `offer-angle-generator` | 10 offer framings, each with the psychology behind it named |
| `pin-brief-generator` | A batch of Pinterest-shaped pin briefs: 2:3 format, layout role, overlay text, Pinterest-native copy per pin |
| `creative-contrast-qa` | Pass/fail QA on a creative — text-over-face/product, pixel contrast, platform safe-area, size floor |
| `shoot-brief-builder` | A photographer-ready shoot brief: shot list, lighting/mood, set/prop notes, deliverable specs |
| `competitor-profiler` | A structured competitor profile: 8 sourced dimensions + a synthesis line, every claim tagged Sourced/Inference/Unconfirmed |
| `market-map-lite` | A category landscape map: segments with named players, sourced claims, confidence-tagged placements, and the white-space read |
| `positioning-one-pager` | A standing positioning one-pager: alternatives honestly framed (real strengths named first), the honest gap, and where the brand sits in it |
| `pricing-page-teardown` | A pricing-psychology read of one pricing page: tier map, value-axis audit (never gated twice), anchor/decoy detection, enterprise-row honesty |
| `launch-readiness-scorecard` | A launch-plan readiness scorecard: per-dimension grades (channels, assets, measurement, positioning, sequencing, rollback) + the fix each gap needs |
| `buyer-snapshot` | A sourced buyer-evidence snapshot: segments backed by review/community/case-study evidence, purchase triggers, ranked decision criteria, confidence-tagged |
| `agent-readiness-checker` | A five-dimension agent-readiness scorecard for a site: llms.txt quality, schema.org coverage, brand-context consistency, MCP discoverability, extraction-readiness |
| `brand-context-injector` | A brand-aware agent stack: Jinn MCP registration (or llms.txt/brand.json fallback) + a persistent CLAUDE.md stanza — one-time setup, not a read |
| `suite-orchestrator` | A diagnosed, sequenced routing plan across this catalog for a vague marketing ask: which skills, what order, why, and the handoff |
| `video-hook-analyzer` | A hook-strength read for a video opening: hook type named, retention risks flagged with fixes, STRONG/WORKABLE/WEAK verdict |
| `ugc-script-writer` | A UGC-format video script: creator-voice, direct-response spine, shot/beat timing, claim slots the creator fills with their real experience |
| `storyboard-from-dna` | A shot-by-shot storyboard with a locked continuity spine, ready for a director, editor, or AI-video render pipeline |
| `comparison-page` | A finished, publishable comparison page in the brand's voice: against one rival, for people leaving one, or a list of alternatives, with every rival fact sourced and dated |
| `marketing-ideas-shortlist` | A short, ranked list of marketing ideas the business can afford and staff, each with a first small test costed in cash and hours and the two to start this month |
| `offer-rebuild` | A rebuilt offer ready to run (name, headline, copy, the deal, the terms) with what it costs per order, plus two alternates |
| `one-pager-builder` | One finished, designed page about a brand's products (flyer, sell sheet, data sheet, leave-behind or infographic) as a self-contained HTML file |
| `product-listing-writer` | Finished product listings ready to paste: titles, descriptions, bullets, specs, search terms and SEO fields for an online store and for marketplaces |
| `product-truth-sheet` | One finished brand context file every writer and assistant starts from: products, buyers, their words, the difference from alternatives, the voice, what to say and never say |
| `review-requests-and-replies` | A finished review ask kit (in person, text, email, card in the box, reminder) and a finished reply under every review, with a plain call on each |
| `brand-voice-guide` | A finished brand voice guide: how the brand sounds, how it shifts by audience and channel, and what it never says, each rule shown as a write-this-not-that pair |
| `claims-registry` | A brand's claims sheet in one table: claims it can use today with exact words and proof, claims that need proof first, and lines to avoid and why |
| `comment-replies` | Finished replies to the comments on a brand's own social posts, one under each comment, with a plain call on each |
| `creator-brief-pack` | A finished creator pack: a shortlist of creators who fit the buyer, a one-page brief per creator and a first message, with deal shape, rough price, disclosure and tracking |
| `organic-social-plan` | An organic social plan with the posts written: platforms and their jobs, a weekly rhythm priced in hours, a daily reply routine, and two weeks of dated posts |
| `pre-post-check` | A last-minute check of any finished piece against the product's facts: a plain call (send it, send with fixes, or hold) and the piece back, corrected |
| `tiktok-shop-content-plan` | A dated run of TikTok Shop videos with the scripts written: product, format, first frame, spoken lines, on-screen text, caption and buy link, batched into filming sessions |
| `content-brief` | A finished one-page brief for one piece of content that a writer, freelancer or agency can draft from without a meeting |
| `content-ideas` | A batch of content ideas a brand can make: each with a working title, format, platform and size, the first line written in the brand's voice, and the point the reader keeps |
| `product-answers` | Correct answers to customers' product questions in the brand's voice: one reply, a batch, a finished FAQ page, or a set of saved support replies |
| `brand-story` | A brand's identity and story as one finished foundation document: the brand in one line, the About page, a short bio, how it sounds and how it looks as rules a designer can follow |
| `content-strategy` | What a brand should publish and in what order: three to five themes tied to what it sells, a ranked topic list with the reason for the order, and what to update or stop |
| `ideal-customer-profile` | A finished ideal customer profile: a one-line definition to qualify against, how to recognise one, who buys and who uses, what starts their search and their pains ranked |
| `landing-page-copy` | Finished copy for a page on your own site, every section written out: a landing page, product page, homepage, pricing page, about page, a hero alone, or a rewrite |
| `positioning-audit` | A plain verdict on whether a brand's positioning works, the one cause behind the trouble with the line that shows it, and the rewrite when it does not |
| `sales-collateral-set` | A matched sales set a team can send today: a one-pager, a slide-by-slide deck outline with speaker notes, and a leave-behind, with one story through all three |
| `value-proposition` | Finished value proposition statements from one positioning, told to each customer group, buyer or channel, ready to paste |
| `messaging-framework` | A finished messaging framework: the main message, three supporting points with proof, a block per main audience, the voice, how it flexes by channel, objections answered, and the tagline, pitch and boilerplate |
| `lifecycle-email-program` | A finished lifecycle email program for a store: the flows it needs, who enters and leaves each, how they stay out of each other's way, and every email written out with send time, subject, preview, body and button |
| `static-ad-concepts` | A production brief for static image ads: each concept with its angle, the on-image words and post copy in full, the visual and layout, the format and pixel size, and the claim it rests on |
| `video-ad-plan` | Finished short video ad plans an editor can make: hooks with variants to test, the script line by line with on-screen text, the shot list, the sound, and the source of every claim |
| `retargeting-sequence` | A retargeting sequence for site visitors who leave without buying: audiences and windows, the message and proof at each stage, how often each person sees an ad and when they drop out, and every ad written out |
| `ad-policy-check` | A pre-submit check of a finished ad against each platform's ad rules: a verdict per platform, each risky line quoted with the policy words behind it, the disclosures it needs, and the corrected ad ready to paste |
| `popup-and-signup-copy` | A signup popup ready to paste: the offer, headline, body, button and no-thanks line, form and consent, when and to whom it shows, the mobile version, the thank-you screen, and two versions to test |
| `creator-vetting` | A go, go-with-conditions or no-go call on a creator or a shortlist: audience match, whether their numbers hold up, red flags, and the gifting, affiliate or paid terms to offer with the math |
| `customer-survey-kit` | A customer survey ready to load: eight questions or fewer checked for leading wording, the invite and reminder, who to send it to, and a sheet for sorting the answers |
| `referral-program` | A refer-a-friend program ready to switch on: rewards sized from your prices, the refer and landing pages, share messages, the two emails and the terms |
| `lead-magnet` | The free thing to give away for emails, picked and made: the choice and why, the whole checklist, guide, template, quiz or email course written out, the signup page lines and the delivery email |
| `sms-program` | A text message program set up and written: the sign-up and consent wording, the STOP and HELP replies, the automated texts and campaign texts with their timing, and every text with its length counted |
| `newsletter-edition` | This week's newsletter ready to send: subject line with two alternates, preview text, a lead piece, shorter sections, a clear button for each announcement and a sign-off, in the brand's voice |
| `brand-collab-plan` | A brand partnership plan: three to six partner brands that sell to your buyers, ranked on audience overlap with one collab idea each, then the top pick in full with the pitch email and who does what, by when |
| `site-seo-audit` | Why your site isn't showing up on Google, from a read of the live site: the fix to make first, the rest in order with the line each one quotes, a pass or fail check by area, and new titles and meta descriptions ready to paste |
| `homepage-audit` | Why visitors land on your homepage and don't buy: the five-second test quoted, a score for each part of the page, three new headlines, and the fixes sorted into this week and this month |
| `interview-prep` | A prep pack for one booked podcast, radio slot, panel or interview: a 30-second opening answer, three stories cut to be told aloud, the hard questions with short spoken answers, lines made to be clipped, what never to say on air, the host intro, the plug and a day-by-day plan to the date |
| `product-page-audit` | Why a product page isn't selling, from a buyer's read of the live page on a phone: the one fix that matters most, then the rest in order, each quoting what the page shows, why it costs sales and the new words to put there |
| `press-pitch-and-release` | A press kit for one story: the pitch email with five subject lines and its follow-up, a one-page press release ready to post, the publications to send it to with the angle for each, when each piece goes out, and the press kit to have ready |
| `giveaway-kit` | A giveaway ready to run: the way people enter chosen for your goal, the official rules in plain words, every post and email written out, a day-by-day run, a fair draw with a record of the pick, and the lines a lawyer or the platform must confirm |
| `affiliate-program` | An affiliate program blogs, review sites and creators can apply to: commission worked from your prices and costs, the terms, the recruiting message with two follow-ups, the application page, the welcome pack and a monthly check |
| `loyalty-program` | A loyalty program ready to switch on: how customers earn and spend points, what a point is worth, the cost of every reward from your prices, every message written out and the terms in plain words, or a stamp card for a counter business |
| `seasonal-sale-kit` | A seasonal sale ready to load and schedule: the dated run counted back from the sale and the last day to order, every email, text, social post and banner line written out, the offer and its floor worked from your prices, the site checklist and a day-before ready check |
| `new-product-test-plan` | Whether people will pay for a new product before you make a batch: the assumption most likely to sink it, the test that fits your shop with every page, email, post and ad written out, pass and kill lines worked from your prices and costs, and a sheet that makes the go, change or stop call |
| `tracking-plan` | Which posts, emails, ads, creators and partners actually bring sales: a tagged link for every channel with one naming rule, the store events to count, set-up steps for Shopify or WooCommerce with Google and Meta, and a test purchase that shows the numbers are real |
| `site-test-plan` | What to test on your store's site, in what order, and whether you have the visitors to test at all: ranked test ideas from what customers say, a sheet for the top tests with the win line and the weeks it takes, a plain answer when traffic is too small, and a read-out sheet that makes the call |
| `wholesale-program-kit` | Wholesale set up so shops can stock you: a wholesale price for every product worked from your shelf price and real cost with both margins shown, minimums, case packs and terms, the line sheet, the order form, the shop application and the replies to buyers who ask |
| `crowdfunding-campaign-kit` | A reward crowdfunding campaign for a new physical product: the goal worked from your real batch cost, shipping and fees, reward tiers that each pay their way, the campaign page, video script, pre-launch emails, launch-day messages, updates, backer survey and delay update |
| `preorder-kit` | Orders taken before the stock is in: the pre-order terms, how many to sell worked from your batch size, the product-page block and cart line, the confirmation, progress, delay and shipping emails, and replies for "where is my order" |
| `order-notification-emails` | The emails your store sends on its own after an order, rewritten to sound like you and cut 'where is my order?' messages: confirmation, shipping, out for delivery, delivered, delay, changed, cancelled, refund, pickup and gift note, paste-ready in your platform's own fields with a plain-text version |
| `email-send-calendar` | This month's sale and promo emails planned and written: a dated send calendar with the day and time, who gets each send and who is left out, the offer, subject lines and the full email, with useful sends between sales, rest days and a quiet week after a big sale |
| `cancel-and-payment-recovery` | Your subscription's cancel flow and failed-payment emails written out in full: a why-are-you-leaving picker, a save offer matched to each reason, the confirmation screen and email, and the timed emails and account notice that bring back customers whose card failed |
| `blog-post-writer` | A finished long-form article for your website's blog, ready to paste: the title, an opening that answers at once, sections that each make a point and a call to action, then the search title, description and web address, links to add, an email and social cut, and a check of every product or health line |
| `product-naming` | A name for a new flavor, shade, scent or line, picked and shown on the pack and in a launch line, with a ranked shortlist of five checked against your range, six to eight more names by idea, and the checks to run before you commit |

Personas — 29 installable marketing agents, each complete on its own and sharper with a brand connected — live in [`agents/`](./agents/).

<!-- packs:start -->
## Install packs

Agents list skill descriptions only up to a fixed budget. In Claude Code that is about 1% of the context window; with all 115 skills installed, most show as a name only and are rarely picked. Install the one or two packs for the work you do, and every skill in them keeps its description. A skill's "Compounds with" list can name a skill from another pack; install that pack too when you want it.

| Pack | For | Skills | Install |
|------|-----|--------|---------|
| **Brand foundation** | Who you are, who you sell to and what you say | 14 | [below](#pack-brand-foundation) |
| **Social and content** | Posts, blogs, calendars and content ideas | 13 | [below](#pack-social-and-content) |
| **Email and SMS** | Flows, sends, newsletters, popups and texts | 10 | [below](#pack-email-and-sms) |
| **Ads and creative** | Paid ads, video, shoots and creative checks | 14 | [below](#pack-ads-and-creative) |
| **Store and product pages** | Listings, product pages, site copy and store measurement | 13 | [below](#pack-store-and-product-pages) |
| **Launches and promotions** | Launches, sales, preorders, giveaways and press | 10 | [below](#pack-launches-and-promotions) |
| **Search and AI visibility** | Google, AI assistants and how they read your site | 14 | [below](#pack-search-and-ai-visibility) |
| **Competitors and market** | Rivals, the market and which move to make | 11 | [below](#pack-competitors-and-market) |
| **Partners and programs** | Affiliates, referrals, loyalty, wholesale, creators and outreach | 10 | [below](#pack-partners-and-programs) |
| **Review and checks** | Check work before it ships; pairs with any pack | 6 | [below](#pack-review-and-checks) |

<a id="pack-brand-foundation"></a>
**Brand foundation** — `know-your-brand-dna`, `brand-context-injector`, `product-truth-sheet`, `brand-story`, `brand-voice-guide`, `launch-positioning`, `positioning-audit`, `positioning-one-pager`, `messaging-framework`, `value-proposition`, `ideal-customer-profile`, `buyer-persona-generator`, `buyer-snapshot`, `claims-registry`

```bash
npx skills add JinnWorks/jinn-skills --skill know-your-brand-dna brand-context-injector product-truth-sheet brand-story brand-voice-guide launch-positioning positioning-audit positioning-one-pager messaging-framework value-proposition ideal-customer-profile buyer-persona-generator buyer-snapshot claims-registry
```

<a id="pack-social-and-content"></a>
**Social and content** — `social-posts`, `content-ideas`, `content-strategy`, `calendar-planner`, `content-rotation`, `organic-social-plan`, `content-atomizer`, `content-brief`, `hook-and-lede-writer`, `comment-replies`, `content-cadence-grader`, `blog-post-writer`, `community-value-planner`

```bash
npx skills add JinnWorks/jinn-skills --skill social-posts content-ideas content-strategy calendar-planner content-rotation organic-social-plan content-atomizer content-brief hook-and-lede-writer comment-replies content-cadence-grader blog-post-writer community-value-planner
```

<a id="pack-email-and-sms"></a>
**Email and SMS** — `email-sequence`, `lifecycle-email-program`, `email-send-calendar`, `order-notification-emails`, `popup-and-signup-copy`, `lead-magnet`, `sms-program`, `cancel-and-payment-recovery`, `newsletter-edition`, `messaging-ab-tester`

```bash
npx skills add JinnWorks/jinn-skills --skill email-sequence lifecycle-email-program email-send-calendar order-notification-emails popup-and-signup-copy lead-magnet sms-program cancel-and-payment-recovery newsletter-edition messaging-ab-tester
```

<a id="pack-ads-and-creative"></a>
**Ads and creative** — `ad-copy-variants`, `ad-policy-check`, `static-ad-concepts`, `video-ad-plan`, `retargeting-sequence`, `creative-contrast-qa`, `swipe-brief-builder`, `ugc-script-writer`, `video-hook-analyzer`, `storyboard-from-dna`, `shoot-brief-builder`, `pin-brief-generator`, `offer-angle-generator`, `on-brand-artifact-builder`

```bash
npx skills add JinnWorks/jinn-skills --skill ad-copy-variants ad-policy-check static-ad-concepts video-ad-plan retargeting-sequence creative-contrast-qa swipe-brief-builder ugc-script-writer video-hook-analyzer storyboard-from-dna shoot-brief-builder pin-brief-generator offer-angle-generator on-brand-artifact-builder
```

<a id="pack-store-and-product-pages"></a>
**Store and product pages** — `product-listing-writer`, `product-page-audit`, `homepage-audit`, `landing-page-copy`, `product-answers`, `review-requests-and-replies`, `site-test-plan`, `tracking-plan`, `offer-rebuild`, `product-naming`, `one-pager-builder`, `customer-survey-kit`, `tiktok-shop-content-plan`

```bash
npx skills add JinnWorks/jinn-skills --skill product-listing-writer product-page-audit homepage-audit landing-page-copy product-answers review-requests-and-replies site-test-plan tracking-plan offer-rebuild product-naming one-pager-builder customer-survey-kit tiktok-shop-content-plan
```

<a id="pack-launches-and-promotions"></a>
**Launches and promotions** — `product-launch-playbook`, `launch-readiness-scorecard`, `seasonal-sale-kit`, `preorder-kit`, `new-product-test-plan`, `crowdfunding-campaign-kit`, `giveaway-kit`, `campaign-brief`, `press-pitch-and-release`, `interview-prep`

```bash
npx skills add JinnWorks/jinn-skills --skill product-launch-playbook launch-readiness-scorecard seasonal-sale-kit preorder-kit new-product-test-plan crowdfunding-campaign-kit giveaway-kit campaign-brief press-pitch-and-release interview-prep
```

<a id="pack-search-and-ai-visibility"></a>
**Search and AI visibility** — `site-seo-audit`, `seo-content-brief`, `programmatic-seo-planner`, `topical-authority-mapper`, `topic-gap-analyzer`, `aeo-formatter`, `citability-checker`, `query-fanout-explorer`, `citation-source-mapper`, `ai-visibility-snapshot`, `brand-fact-checker`, `llms-txt-generator`, `agent-access-checker`, `agent-readiness-checker`

```bash
npx skills add JinnWorks/jinn-skills --skill site-seo-audit seo-content-brief programmatic-seo-planner topical-authority-mapper topic-gap-analyzer aeo-formatter citability-checker query-fanout-explorer citation-source-mapper ai-visibility-snapshot brand-fact-checker llms-txt-generator agent-access-checker agent-readiness-checker
```

<a id="pack-competitors-and-market"></a>
**Competitors and market** — `competitor-positioning-map`, `competitor-profiler`, `battlecard-generator`, `market-map-lite`, `pricing-page-teardown`, `comparison-page`, `ad-teardown`, `review-to-adcopy`, `social-listening-brief`, `marketing-ideas-shortlist`, `marketing-decision`

```bash
npx skills add JinnWorks/jinn-skills --skill competitor-positioning-map competitor-profiler battlecard-generator market-map-lite pricing-page-teardown comparison-page ad-teardown review-to-adcopy social-listening-brief marketing-ideas-shortlist marketing-decision
```

<a id="pack-partners-and-programs"></a>
**Partners and programs** — `affiliate-program`, `referral-program`, `loyalty-program`, `wholesale-program-kit`, `brand-collab-plan`, `creator-brief-pack`, `creator-vetting`, `outbound-message-writer`, `sales-collateral-set`, `customer-story-builder`

```bash
npx skills add JinnWorks/jinn-skills --skill affiliate-program referral-program loyalty-program wholesale-program-kit brand-collab-plan creator-brief-pack creator-vetting outbound-message-writer sales-collateral-set customer-story-builder
```

<a id="pack-review-and-checks"></a>
**Review and checks** — `suite-orchestrator`, `brand-guardrails-review`, `brand-voice-checker`, `brand-messaging-audit`, `pre-post-check`, `claim-provenance-checker`

```bash
npx skills add JinnWorks/jinn-skills --skill suite-orchestrator brand-guardrails-review brand-voice-checker brand-messaging-audit pre-post-check claim-provenance-checker
```

<!-- packs:end -->

## Install

Install a pack from [Install packs](#install-packs) above. To install every skill:

```bash
npx skills add JinnWorks/jinn-skills
```

Works across 70+ agents via [skills.sh](https://skills.sh). Or install manually:

```bash
git clone https://github.com/JinnWorks/jinn-skills.git
cp -r jinn-skills/skills/* ~/.claude/skills/       # Claude Code
# or point your agent's skills directory at jinn-skills/skills
```

Claude Code and Codex auto-discover `skill-name/SKILL.md`. **Cursor** has no native skill discovery — paste a skill's body into your prompt, or reference the file directly.

## Connect to Jinn

Signed in through [Start here](#start-here)? You are connected, so skip this section. To try the three showcase brands without an account, use a demo token.

The skills speak MCP natively — no client code, no npm package. Point your agent at Jinn's gateway and give it a token.

### 1. Get a demo token

```bash
curl -X POST https://app.jinn.works/api/agents/request-demo-token
```

Returns a short-lived token that can read the **public Brand DNA projection** for three showcase brands (`paleo-pro`, `bloombelly`, `better-weather`). The token is shown once.

**Usage transparency:** when a skill in this catalog requests a demo token, it includes its own name (e.g. `{"skill":"brand-voice-checker"}`) so we can see which skills people actually use. That's the entire payload — no content, no identity, nothing else. The field is optional; a bare request (like the one above) works identically.

### 2. Add the MCP server

`.mcp.json`:

```json
{
  "mcpServers": {
    "jinn": {
      "type": "http",
      "url": "https://app.jinn.works/api/mcp",
      "headers": { "Authorization": "Bearer ${JINN_MCP_TOKEN}" }
    }
  }
}
```

`.env`:

```
JINN_MCP_TOKEN=jmcp_...   # the token from step 1
```

> **Claude Code header-substitution caveat** ([anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)): some versions send `${JINN_MCP_TOKEN}` literally instead of expanding it. If a call returns `token_malformed`, use the CLI form, which is known-good:
> ```bash
> claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
>   --header "Authorization: Bearer jmcp_your_token_here"
> ```

### 3. Verify the connection

Run the `know-your-brand-dna` skill (or just ask your agent to call `get_token_context`). It'll list the brands your token can reach and read one back. Then run any other skill with a brand in scope — the deliverable comes back anchored to that brand.

### Tools your token can call

Your token's plan is the `tier` field that `get_token_context` returns: `demo` (the free token above, showcase brands only), then `connected`, `brand`, and `agency`. Each tier reaches everything the tier below it does. A tool above your tier doesn't appear in `tools/list` at all.

| Tool | Tier | What it returns |
|------|------|-----------------|
| `ping` | Any | A health check that the gateway is reachable |
| `get_token_context` | Any | Your token's plan (`tier`), subscription status (`subscription_status`, plus `grace_warning` and `renewal_url` when a payment is past due), allowed brands, scopes, and expiry |
| `get_brand_dna_public` | Any | A brand's bounded DNA projection (identity, voice, positioning angle, strategy layer: messaging pillars, pain points, audience tribes) by slug |
| `get_brand_design_tokens` | Connected and up for your own brand; a demo token reads only brands that opted in to public design export | The brand's DTCG design tokens — color, type, spacing, radius, motion |
| `get_brand_design_md` | Connected and up for your own brand; a demo token reads only brands that opted in to public design export | Render-ready visual guidelines (grid, do/don't, conventions) as `design.md` |
| `ask_brand` | Connected and up | Answers a question from the brand's record: the matched facts (each with its source) plus a coverage note listing what it could answer and the genuine gaps. At Brand tier it also matches the full DNA and per-product fields. The question text is logged so the brand owner can see what was asked. |
| `brief_task` | Connected and up | A task brief from the brand's record: do and don't lines, guidance quoting the record text it rests on, what the record does not know, and linked pictures. Capped per person per hour |
| `search_assets` | Connected and up | The brand's own pictures matching a query, with links that expire after an hour |
| `get_brand_kit` | Brand and up | Render-ready brand kit: colors, fonts, logo, name, spacing |
| `get_brand_dna` | Brand and up | The full canonical Brand DNA, including product and commercial fields and the competitive playbook |
| `get_brand_guidelines` | Brand and up | The brand's guidelines, including a voice section that marks which lines a person corrected and which Jinn drafted |
| `get_brand_products` | Brand and up | Per-product detail: name, description, category, form factor, hero ingredients, ingredients, certifications and claims, dimensions, weight, URL |
| `get_brand_design_system` | Brand and up | The design system measured from the brand's live site; every value carries a confidence |
| `list_design_extraction_runs` | Brand and up | The design-extraction runs recorded for the brand |
| `get_product_design_system` | Brand and up | One product page's measured design, as overrides of the brand's design system |

`get_brand_dna_public` serves a **curated subset** at every tier — competitive intelligence, pricing, and internal metadata are never in it. The full canonical DNA is `get_brand_dna`, at Brand tier and up.

### What the Brand plan adds

These skills read `tier` from `get_token_context` and add one step when the richer tool is listed. Below that tier the step is skipped and the skill runs exactly as before.

- **The brand's own competitive record** (`get_brand_dna`): `battlecard-generator`, `competitor-positioning-map`, `offer-angle-generator`, `pricing-page-teardown`. Every line drawn from the record is labeled as the brand's own view, not verified market fact.
- **Per-product detail** (`get_brand_products`): `shoot-brief-builder`, `ugc-script-writer`, `storyboard-from-dna`, `review-to-adcopy`, `product-launch-playbook`. Ingredients and form factor become named product truth; certifications and claims are the only record source for a product claim.
- **The measured design system** (`get_brand_design_system`): `creative-contrast-qa`, `on-brand-artifact-builder`. Live-site colors, type and buttons, each with its confidence shown.

From Connected up, `brand-fact-checker`, `claim-provenance-checker` and `brand-guardrails-review` also check claims one `ask_brand` question at a time; anything the record can't answer is reported as unconfirmed, never asserted.

### If a call fails

Every failure carries a machine-readable code in the JSON-RPC error `data.code`:

| Code | Meaning | What to do |
|------|---------|-----------|
| `token_expired` | Demo token past its expiry | Request a new one (step 1) |
| `token_revoked` | Token was revoked | Request a new one |
| `token_malformed` | Bad `Authorization` header (often the substitution bug) | Use the `claude mcp add --header` form above |
| `not_found` (tool error) | Brand not in your token's allowlist (or no such brand) | Call `get_token_context` to see which brands you can read |
| `tier_required` (tool error) | The tool needs a higher plan (`data.required_tier` names it) | The error carries `data.upgrade_url`; the skill falls back to its lower rung and says so |

Each skill also surfaces its own remediation line for these states, so a connected skill falls back cleanly to its standalone form rather than erroring out.

## License

MIT — see [LICENSE](./LICENSE).
