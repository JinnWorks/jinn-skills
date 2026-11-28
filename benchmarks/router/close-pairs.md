# Close pairs — description worklist

Two skills a customer could confuse, the one-line difference in the customer's words, and whether each skill's frontmatter description states that difference today. This is the worklist for description fixes; no SKILL.md was edited with it.

- **States it = yes** when the description names the sibling, or says what it is not or when not to use it in words that cover the sibling. A defining condition the sibling merely lacks does not count.
- **Hard lines** = lines in `prompts-hard.jsonl` whose expected skill is the left (or right) skill and that name the other in `rejected_skills` or `acceptable_secondary_skills`.
- Built 2026-11-28 against the 85 skills under `skills/`.

110 pairs. Neither description states the difference: 55. At least one description does not: 104.

| # | Skill A | Skill B | The difference, in the customer's words | A states it | B states it | Hard lines A→B / B→A |
|---|---------|---------|------------------------------------------|-------------|-------------|----------------------|
| 1 | `email-sequence` | `lifecycle-email-program` | One email flow I can load today, or the whole set of automated emails my shop should run and how they hand off. | no | no | 2 / 2 |
| 2 | `ad-copy-variants` | `static-ad-concepts` | Just the words for ads, or image ads thought up and specified for a designer. | no | yes | 2 / 2 |
| 3 | `static-ad-concepts` | `swipe-brief-builder` | A set of new image-ad ideas from my brand, or one brief built from three ads I already like. | no | no | 2 / 2 |
| 4 | `static-ad-concepts` | `pin-brief-generator` | Paid image ads across platforms, or a batch of Pinterest pins. | no | no | 2 / 2 |
| 5 | `ad-copy-variants` | `offer-angle-generator` | Finished ad copy, or the different ways I could frame the deal before writing it. | no | yes | 2 / 2 |
| 6 | `offer-angle-generator` | `offer-rebuild` | New ways to frame the same deal, or a better deal that still makes money. | no | yes | 2 / 2 |
| 7 | `offer-rebuild` | `pricing-page-teardown` | Fix the offer itself, or tell me what an existing pricing page is doing. | no | yes | 2 / 2 |
| 8 | `review-to-adcopy` | `ad-copy-variants` | Mine reviews for ad angles, or write the ads. | yes | no | 2 / 2 |
| 9 | `ad-teardown` | `swipe-brief-builder` | Take these ads apart one by one, or merge them into one brief. | no | yes | 2 / 2 |
| 10 | `video-ad-plan` | `ugc-script-writer` | Plan paid video ads with sourced claims and shots, or write one script a creator says on camera. | yes | no | 2 / 2 |
| 11 | `video-ad-plan` | `storyboard-from-dna` | Plan the ad (hooks, script, shots, sound, claim sources), or draw the video frame by frame so the look holds. | yes | no | 2 / 2 |
| 12 | `storyboard-from-dna` | `ugc-script-writer` | Frames and visual continuity, or the spoken words. | yes | no | 2 / 2 |
| 13 | `video-ad-plan` | `video-hook-analyzer` | Plan new video ads, or grade the opening of one I already have. | no | no | 2 / 2 |
| 14 | `tiktok-shop-content-plan` | `ugc-script-writer` | A month of shoppable TikTok Shop videos with scripts, or one standalone script. | yes | no | 2 / 2 |
| 15 | `tiktok-shop-content-plan` | `video-ad-plan` | Organic videos that sell from my TikTok Shop, or paid video ads. | no | no | 2 / 2 |
| 16 | `creator-brief-pack` | `ugc-script-writer` | Find, brief and approach creators, or write the script a signed creator films. | yes | no | 2 / 2 |
| 17 | `creator-brief-pack` | `outbound-message-writer` | A creator programme (who, deal, brief, disclosure, first message), or one message to a person I already picked. | yes | no | 2 / 2 |
| 18 | `storyboard-from-dna` | `shoot-brief-builder` | A shot-by-shot board for a video, or a brief for a stills photo shoot. | yes | no | 2 / 2 |
| 19 | `content-brief` | `seo-content-brief` | A brief for any piece built on its argument, or a brief for a page that has to rank for a search term. | no | no | 2 / 2 |
| 20 | `content-strategy` | `calendar-planner` | What to cover and in what order, or what goes out on which date. | yes | no | 2 / 2 |
| 21 | `content-strategy` | `topical-authority-mapper` | Themes and topics tied to what I sell, or a cluster-by-cluster depth map of my existing site. | no | no | 2 / 2 |
| 22 | `content-ideas` | `content-strategy` | A batch of ideas to pick from, or a ranked plan of what to cover first and why. | yes | no | 2 / 2 |
| 23 | `content-ideas` | `social-posts` | Ideas with a first line, or the finished posts. | yes | no | 2 / 2 |
| 24 | `content-ideas` | `hook-and-lede-writer` | Ideas for many pieces, or ranked openings for one piece. | no | no | 2 / 2 |
| 25 | `content-ideas` | `marketing-ideas-shortlist` | Things to post or publish, or marketing moves of any kind costed for my budget. | no | no | 2 / 2 |
| 26 | `content-ideas` | `social-listening-brief` | Ideas from my own brand, or angles read from what is getting engagement this week. | no | no | 2 / 2 |
| 27 | `organic-social-plan` | `calendar-planner` | A social plan with the posts written, or dated slots across channels that we fill ourselves. | yes | yes | 2 / 2 |
| 28 | `organic-social-plan` | `social-posts` | The plan and the posts, or just the posts. | yes | no | 2 / 2 |
| 29 | `organic-social-plan` | `content-rotation` | Start one brand's social properly, or share one feed fairly between several products. | no | no | 2 / 2 |
| 30 | `content-brief` | `campaign-brief` | A brief for one piece, or a brief for a whole campaign across writer, designer and media buyer. | no | no | 2 / 2 |
| 31 | `brand-voice-guide` | `brand-voice-checker` | Write down how we sound, or check whether a draft sounds like AI wrote it. | no | no | 2 / 2 |
| 32 | `brand-voice-guide` | `brand-guardrails-review` | Write the voice rules, or check a draft against them. | no | yes | 2 / 2 |
| 33 | `brand-voice-guide` | `brand-story` | Just how we sound, or the whole brand: idea, story, voice and look. | no | no | 2 / 2 |
| 34 | `brand-story` | `product-truth-sheet` | Create or rebuild the brand itself, or write down the brand we already have for writers and assistants. | no | no | 2 / 2 |
| 35 | `product-truth-sheet` | `brand-context-injector` | A brand file every writer and assistant starts from, or wiring the brand into one coding project. | no | no | 2 / 2 |
| 36 | `product-truth-sheet` | `messaging-framework` | Everything about the brand written down once, or the set of words every page and pitch draws from. | no | no | 2 / 2 |
| 37 | `messaging-framework` | `value-proposition` | The whole messaging framework, or value statements for each audience or channel from a set positioning. | no | no | 2 / 2 |
| 38 | `value-proposition` | `positioning-one-pager` | Words to paste per channel, or the reference doc on the alternatives and where we stand. | no | no | 2 / 2 |
| 39 | `messaging-framework` | `positioning-one-pager` | The words everyone uses, or the positioning reference those words rest on. | no | no | 2 / 2 |
| 40 | `messaging-framework` | `launch-positioning` | Standing company messaging, or positioning for one launch. | no | no | 2 / 2 |
| 41 | `value-proposition` | `messaging-ab-tester` | Value lines to use, or versions to test against each other. | no | no | 2 / 2 |
| 42 | `positioning-audit` | `brand-messaging-audit` | Is our position itself any good, or does our copy carry a strategy we trust. | yes | no | 2 / 2 |
| 43 | `positioning-audit` | `positioning-one-pager` | Judge and rewrite the position we have, or write the standing positioning doc. | no | no | 2 / 2 |
| 44 | `positioning-audit` | `launch-positioning` | Judge our standing position, or position something that is launching. | no | no | 2 / 2 |
| 45 | `ideal-customer-profile` | `buyer-persona-generator` | Decide who to chase and who not to, or describe the people inside the target. | yes | no | 2 / 2 |
| 46 | `ideal-customer-profile` | `buyer-snapshot` | Make the call on who to chase, or gather sourced evidence on who buys in the category. | yes | no | 2 / 2 |
| 47 | `claims-registry` | `claim-provenance-checker` | Keep one sheet of what we may claim, or audit the claims in one document. | no | no | 3 / 2 |
| 48 | `claims-registry` | `pre-post-check` | The standing list of allowed claims, or a last fact check of one finished piece. | no | no | 2 / 2 |
| 49 | `pre-post-check` | `brand-guardrails-review` | Are the product facts right, or does it follow our brand rules and voice. | no | no | 2 / 3 |
| 50 | `pre-post-check` | `claim-provenance-checker` | Product facts checked before sending, or strategy claims typed by the evidence behind them. | no | no | 2 / 2 |
| 51 | `one-pager-builder` | `sales-collateral-set` | One designed page, or a matched one-pager, deck and leave-behind. | yes | no | 2 / 2 |
| 52 | `one-pager-builder` | `on-brand-artifact-builder` | A designed product page, flyer or infographic, or an HTML deck, landing section or carousel. | yes | no | 2 / 2 |
| 53 | `sales-collateral-set` | `battlecard-generator` | Pieces buyers see, or the rep's internal card against one rival. | no | no | 2 / 2 |
| 54 | `comparison-page` | `battlecard-generator` | A public vs page, or an internal sales card. | yes | no | 2 / 2 |
| 55 | `comparison-page` | `programmatic-seo-planner` | One finished comparison page, or a plan for a whole set of pages from one template. | no | yes | 2 / 2 |
| 56 | `comparison-page` | `competitor-profiler` | A page for buyers to read, or a sourced research profile of one rival for us. | no | no | 2 / 2 |
| 57 | `one-pager-builder` | `customer-story-builder` | A page about our product, or proof built from one customer's words and results. | no | no | 2 / 2 |
| 58 | `landing-page-copy` | `product-listing-writer` | A whole page on my own site, or listing fields for store and marketplace product pages. | yes | yes | 2 / 2 |
| 59 | `landing-page-copy` | `on-brand-artifact-builder` | The words for a page, or a built HTML file. | yes | no | 2 / 2 |
| 60 | `landing-page-copy` | `aeo-formatter` | Rewrite a page so people buy, or so AI assistants can quote it. | no | no | 2 / 2 |
| 61 | `product-listing-writer` | `tiktok-shop-content-plan` | Listing fields on TikTok Shop, or the videos that sell from it. | no | no | 2 / 2 |
| 62 | `product-answers` | `review-requests-and-replies` | Answer a product question correctly, or reply to reviews and ask for more. | no | no | 2 / 2 |
| 63 | `product-answers` | `comment-replies` | Answer a product question correctly, or reply to the comments under our posts. | no | no | 2 / 2 |
| 64 | `comment-replies` | `review-requests-and-replies` | Comments under our social posts, or reviews on Google and store pages. | no | no | 2 / 2 |
| 65 | `comment-replies` | `social-posts` | Replies under a post, or new posts. | no | no | 2 / 2 |
| 66 | `marketing-ideas-shortlist` | `suite-orchestrator` | A few affordable ideas to test, or a plan for where to start on a broad problem. | no | no | 2 / 2 |
| 67 | `marketing-ideas-shortlist` | `marketing-decision` | Give me options, or make the call between options I have. | no | no | 2 / 2 |
| 68 | `topical-authority-mapper` | `topic-gap-analyzer` | How deep my own site is per topic, or what named rivals cover that I don't. | no | no | 2 / 1 |
| 69 | `seo-content-brief` | `topical-authority-mapper` | A brief for one keyword, or the site-wide cluster map and build order. | no | yes | 2 / 2 |
| 70 | `seo-content-brief` | `aeo-formatter` | A brief for a new page, or a rewrite of an existing page for AI answers. | no | yes | 2 / 3 |
| 71 | `citability-checker` | `aeo-formatter` | Score how quotable a page is, or rewrite it to be quotable. | no | yes | 2 / 2 |
| 72 | `llms-txt-generator` | `aeo-formatter` | The site's AI discovery file, or one page rewritten. | no | yes | 2 / 1 |
| 73 | `content-cadence-grader` | `content-rotation` | Grade how steadily we posted, or decide what to post next. | yes | no | 1 / 2 |
| 74 | `hook-and-lede-writer` | `social-posts` | Ranked openings to choose from, or the finished post. | no | yes | 1 / 2 |
| 75 | `hook-and-lede-writer` | `ad-copy-variants` | Openings for a piece, or paid ad copy within platform limits. | no | no | 1 / 2 |
| 76 | `claim-provenance-checker` | `brand-fact-checker` | Can we prove what we say, or is what AI says about us true. | yes | no | 1 / 2 |
| 77 | `citability-checker` | `brand-voice-checker` | Would an AI answer quote it, or does it sound like AI wrote it. | yes | no | 2 / 2 |
| 78 | `citation-source-mapper` | `community-value-planner` | Which sites AI answers lean on, or where we should take part and help. | no | no | 1 / 2 |
| 79 | `calendar-planner` | `content-rotation` | A dated calendar, or a rotation between products sharing one feed. | yes | no | 1 / 2 |
| 80 | `programmatic-seo-planner` | `seo-content-brief` | A set of template pages, or a brief for one page. | yes | no | 1 / 2 |
| 81 | `battlecard-generator` | `competitor-profiler` | What reps say in a deal, or everything sourced about one rival. | no | no | 2 / 2 |
| 82 | `market-map-lite` | `competitor-positioning-map` | Who is in a market I don't know yet, or named rivals on two axes. | yes | no | 2 / 2 |
| 83 | `buyer-snapshot` | `buyer-persona-generator` | Sourced evidence on who buys, or personas to aim messaging at. | yes | yes | 2 / 2 |
| 84 | `launch-readiness-scorecard` | `product-launch-playbook` | Grade the launch plan I have, or write the plan. | yes | no | 2 / 2 |
| 85 | `agent-access-checker` | `agent-readiness-checker` | Can AI crawlers reach the site, or do they understand it once in. | no | yes | 2 / 2 |
| 86 | `video-hook-analyzer` | `hook-and-lede-writer` | Grade a video's opening seconds, or write ranked openings for a piece. | no | no | 2 / 2 |
| 87 | `content-atomizer` | `social-posts` | Cut one long piece into posts, or write new posts from an idea. | yes | yes | 2 / 3 |
| 88 | `brand-voice-checker` | `brand-guardrails-review` | Does it sound like AI, or does it break our brand rules. | yes | no | 2 / 2 |
| 89 | `know-your-brand-dna` | `brand-context-injector` | Read back what Jinn knows about us, or wire it into a project for every session. | no | yes | 2 / 2 |
| 90 | `sales-collateral-set` | `on-brand-artifact-builder` | The words for a sales set, or a built HTML deck. | no | no | 2 / 2 |
| 91 | `ai-visibility-snapshot` | `brand-fact-checker` | Do AI assistants name us when buyers ask, or are the facts they state about us right. | no | no | 2 / 2 |
| 92 | `community-value-planner` | `social-listening-brief` | Where to take part and help, or what is getting engagement this week. | no | no | 2 / 2 |
| 93 | `launch-positioning` | `positioning-one-pager` | Positioning for a launch, or the standing reference doc. | no | yes | 2 / 2 |
| 94 | `ugc-script-writer` | `video-hook-analyzer` | Write a new creator script, or grade the opening of one that exists. | yes | no | 2 / 2 |
| 95 | `creative-contrast-qa` | `brand-guardrails-review` | Can the words on the finished image be read, or do they break our brand rules. | yes | no | 2 / 2 |
| 96 | `shoot-brief-builder` | `swipe-brief-builder` | A brief for a photo shoot, or one ad brief built from three reference ads. | no | no | 2 / 2 |
| 97 | `market-map-lite` | `competitor-profiler` | Who is in the whole space, or everything about one rival. | yes | yes | 2 / 2 |
| 98 | `static-ad-concepts` | `ad-teardown` | Make new image ads, or take apart ads that already exist. | yes | yes | 2 / 2 |
| 99 | `tiktok-shop-content-plan` | `calendar-planner` | Shoppable TikTok videos with the scripts, or dated slots across every platform. | yes | no | 2 / 2 |
| 100 | `product-launch-playbook` | `launch-positioning` | The dated plan in order, or what the launch stands for. | no | no | 1 / 1 |
| 101 | `launch-positioning` | `campaign-brief` | What it stands for and how it wins, or the one-page brief creative is built from. | no | no | 1 / 1 |
| 102 | `brand-guardrails-review` | `brand-messaging-audit` | Red-line one draft before it ships, or score the copy already live. | no | no | 1 / 1 |
| 103 | `social-posts` | `content-rotation` | Write the posts, or decide which product gets which day. | no | yes | 1 / 1 |
| 104 | `competitor-positioning-map` | `battlecard-generator` | Where everyone sits in the market, or how to win a deal against one rival. | no | no | 1 / 1 |
| 105 | `customer-story-builder` | `buyer-persona-generator` | Proof from a real customer, or invented buyer profiles. | no | no | 1 / 1 |
| 106 | `email-sequence` | `outbound-message-writer` | Emails to people on our list, or cold messages to strangers. | no | no | 1 / 1 |
| 107 | `messaging-ab-tester` | `ad-copy-variants` | Message bets with hypotheses and a test plan, or loadable ad copy for one platform. | no | no | 1 / 1 |
| 108 | `citability-checker` | `claim-provenance-checker` | Would an AI answer quote it, or can we prove the claims. | yes | no | 1 / 1 |
| 109 | `ai-visibility-snapshot` | `citation-source-mapper` | Do we get named, or which sites the answers come from. | no | yes | 1 / 1 |
| 110 | `topical-authority-mapper` | `calendar-planner` | Which topic clusters to build, or one month's dated plan. | yes | no | 2 / 1 |

## Pairs left out on purpose

The hard tier already had one direction of these; the reverse was not added because no realistic request would send it the wrong way without being contrived: `competitor-positioning-map` → `launch-positioning`, `topic-gap-analyzer` → `competitor-positioning-map` and `citation-source-mapper`, `programmatic-seo-planner` → `competitor-positioning-map`, `hook-and-lede-writer` → `campaign-brief`, `messaging-ab-tester` → `launch-positioning`, `seo-content-brief` → `campaign-brief` and `social-posts`, `outbound-message-writer` → `social-posts`, `ai-visibility-snapshot` → `community-value-planner`, `citability-checker` → `seo-content-brief`, `topic-gap-analyzer` → `seo-content-brief`.

Two honest-overlap requests carry the sibling as an acceptable second instead of a rejection, so those directions have one rejected line rather than two: a verdict on a launch one-liner (`launch-positioning`, with `positioning-audit` acceptable) and product questions asked in TikTok comments (`comment-replies`, with `product-answers` acceptable).
