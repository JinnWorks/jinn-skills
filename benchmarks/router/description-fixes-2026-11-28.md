# Description fixes, 2026-11-28

A skill-choice test of 884 requests recorded wrong first picks, and a reader of one-line job statements thought some skills were the same job. This file covers the 38 skills on those two lists. For each one it gives the old description, the new one and the pair it was fixed for. Only the frontmatter `description` changed; no skill body was touched.

Each new description names its nearest neighbour as "For <job>, use <skill>." Eleven openings were rewritten to lead with what the customer gets: brand-voice-checker, claim-provenance-checker, messaging-framework, product-truth-sheet, value-proposition, messaging-ab-tester, competitor-positioning-map, citability-checker, aeo-formatter, brand-messaging-audit and know-your-brand-dna. The other 27 already opened on what the customer gets, so their openings were kept and their trigger phrases left in place. A script checked that both sides of every pair name each other and that every description is under 900 characters.

## Per skill

### content-rotation

Fixed for: calendar-planner, organic-social-plan (wrong pick p44, p78; same-job group)

Old (483 chars):

> Decide what to post and on which day when several products or properties share one feed: a dated plan for a week, two weeks or a month, the single next post written ready to paste, or an audit of what has gone quiet. It remembers what already ran, so nothing gets pushed every day or forgotten for a month, and hands each plan slot to social-posts to write. Use when you need a rotation across things you sell, not one-off posts. Sharpest when connected to Jinn's Brand DNA over MCP.

New (701 chars):

> Decide what to post and on which day when several products, offers, services or locations share one feed: a dated plan for a week, two weeks or a month with the right mix of promo and other posts, the single next post written ready to paste, or an audit of what has gone quiet. It remembers what already ran, so nothing gets pushed every day or forgotten for a month, and hands each plan slot to social-posts to write. Use when you need a rotation across things you sell, not one-off posts. For a dated calendar of one brand's content with nothing to rotate, use calendar-planner; for a social plan with the posts written, use organic-social-plan. Sharpest when connected to Jinn's Brand DNA over MCP.

### calendar-planner

Fixed for: content-rotation, organic-social-plan, product-launch-playbook (wrong pick p44, p78, h404; same-job group)

Old (451 chars):

> Plan a content calendar a team can actually keep: a week, two weeks, a month or a launch window of dated slots, each with its platform, format, theme, a specific angle and who makes it, plus how to batch the work and an honest count of the hours against the team's time. Use when you need the plan for what goes out when, not the posts themselves or a week-to-week rotation of existing properties. Sharpest when connected to Jinn's Brand DNA over MCP.

New (627 chars):

> Plan a content calendar a team can actually keep: a week, two weeks, a month or a launch window of dated slots across your platforms, each with its format, theme, a specific angle and who makes it, plus how to batch the work and an honest count of the hours against the team's time. Use when you need the plan for what goes out when, not the posts themselves. For deciding which of several products posts next, use content-rotation; for the plan with the posts written, use organic-social-plan; for the whole launch plan with phases and owners, use product-launch-playbook. Sharpest when connected to Jinn's Brand DNA over MCP.

### organic-social-plan

Fixed for: calendar-planner, content-rotation (same-job group)

Old (489 chars):

> Plan a brand's organic social and write the posts that go with it: which platforms and what each one is for, a weekly rhythm priced against the hours the team really has, a short daily reply routine, how to tell at 30 days whether it is working, and two weeks of dated posts ready to paste, each with a picture line or a shot script. Use when someone wants the plan and the posts together, not posts alone or a calendar of empty slots. Sharpest when connected to Jinn's Brand DNA over MCP.

New (588 chars):

> Plan a brand's organic social and write the posts that go with it: which platforms and what each one is for, a weekly rhythm priced against the hours the team really has, a short daily reply routine, how to tell at 30 days whether it is working, and two weeks of dated posts ready to paste, each with a picture line or a shot script. Use when someone wants the plan and the posts together, not posts alone. For dated slots without the writing, use calendar-planner; for sharing one feed between several products, use content-rotation. Sharpest when connected to Jinn's Brand DNA over MCP.

### product-launch-playbook

Fixed for: calendar-planner (wrong pick h404)

Old (486 chars):

> Build a finished, dated launch plan for a new product, a feature, a new variant, a price change or a relaunch: the launch sized first, phases counted back from launch day, every piece with its channel, date, owner and the one thing it says, the launch-day running order, how you will know it worked, and the first three tasks. Use when you are launching something and need the plan in order, not a checklist and not the copy itself. Sharpest when connected to Jinn's Brand DNA over MCP.

New (576 chars):

> Build a finished, dated launch plan for a new product, a feature, a new variant, a price change or a relaunch: the launch sized first, phases counted back from launch day, every piece with its channel, date, owner and the one thing it says, the launch-day running order, how you will know it worked, and the first three tasks. Use when you are launching something and need the plan in order, not a checklist and not the copy itself. For dated content slots around a launch with an honest hours check, use calendar-planner. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-guardrails-review

Fixed for: pre-post-check (wrong pick h04, h388); brand-voice-checker, claim-provenance-checker (same-job group)

Old (488 chars):

> Red-line a draft before it ships (a post, ad, email, landing page, a set of variants, or the words on an image) against a brand's banned words, voice, strategy and claims rules: a plain verdict, every problem quoted with the rule it breaks and a rewrite, each claim kept, rewritten or cut, required legal text left word for word, and the clean copy ready to paste. Use when the copy is already written and needs checking, not writing. Sharpest when connected to Jinn's Brand DNA over MCP.

New (695 chars):

> Red-line a draft before it ships (a post, ad, email, landing page, a set of variants, or the words on an image) against your brand's banned words, voice, strategy and claims rules: a plain verdict, every problem quoted with the rule it breaks and a rewrite, each claim kept, rewritten or cut, required legal text left word for word, and the clean copy ready to paste. Use when the copy is already written and needs checking, not writing. For checking product facts in a finished piece, use pre-post-check; for whether it reads like AI, use brand-voice-checker; for the evidence behind strategy claims in a deck, use claim-provenance-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### pre-post-check

Fixed for: brand-guardrails-review (wrong pick h04, h388); brand-voice-checker, claim-provenance-checker (same-job group)

Old (817 chars):

> Check any finished piece in the last minute before it goes out (an email, a product listing, a page, ads, a reply to a customer, a sell sheet, social posts): every fact is looked up against the product it belongs to, and you get a plain call (send it, send with fixes, or hold) with the count of facts that were wrong or unsupported, the full piece ready to paste with every line that passed left word for word, and a short table of what changed. On a social post it also applies the brand's own formatting, voice and banned words, checks the call to action fits the audience, cuts implied body effects and keeps the post selling, and checks the first screen, the #ad label, rights and length. Use after any writing skill, when the piece is done, not to write it. Sharpest when connected to Jinn's Brand DNA over MCP.

New (881 chars):

> Check any finished piece in the last minute before it goes out (an email, a product listing, a page, ads, a reply to a customer, a sell sheet, social posts): every fact is looked up against the product it belongs to, and you get a plain call (send it, send with fixes, or hold) with the count of facts that were wrong or unsupported, the piece ready to paste with every line that passed left word for word, and a table of what changed. On a social post it also applies the brand's formatting, voice and banned words, cuts implied body effects and keeps the post selling, and checks the call to action, first screen, #ad label, rights and length. Use when the piece is done. For a red-line against voice and rules, use brand-guardrails-review; for AI tells, brand-voice-checker; for claims by evidence, claim-provenance-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-voice-checker

Fixed for: brand-guardrails-review, pre-post-check, claim-provenance-checker (same-job group); citability-checker (its existing neighbour)

Old (333 chars):

> Detect whether copy reads like default-LLM writing — a 0-100 reads-human score, every generic-AI tell quoted and rewritten (hedging, em-dash cadence, empty intensifiers). Use when asking "does this sound like AI?" Red-lining against brand rules is brand-guardrails-review's lane. Sharpest when connected to Jinn's Brand DNA over MCP.

New (548 chars):

> Find out whether your copy sounds like a person or like default-LLM writing: a 0-100 reads-human score, every generic-AI tell quoted and rewritten (hedging, em-dash cadence, empty intensifiers). Use when asking 'does this sound like AI?' For a red-line against your brand's rules, use brand-guardrails-review; for product facts before sending, use pre-post-check; for the evidence behind claims, use claim-provenance-checker; for whether an answer engine would quote it, use citability-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### claim-provenance-checker

Fixed for: brand-guardrails-review, pre-post-check, brand-voice-checker (same-job group)

Old (350 chars):

> Paste a strategy/marketing claim or a doc of them; per claim: type (measured / cited / inferred / asserted / unverifiable), what would verify it, an evidence-only rewrite. Use before a deck, pitch, or landing page ships. Audits YOUR claims, not what AI says about you (brand-fact-checker's lane). Sharpest when connected to Jinn's Brand DNA over MCP.

New (593 chars):

> Know which of your strategy or marketing claims you can back: paste a claim or a doc of them and get, per claim, its type (measured / cited / inferred / asserted / unverifiable), what would verify it, and an evidence-only rewrite. Use before a deck, pitch, or landing page ships. Audits YOUR claims, not what AI says about you (brand-fact-checker's lane). For a red-line against your brand rules, use brand-guardrails-review; for product facts in a finished piece, use pre-post-check; for whether it reads like AI, use brand-voice-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### messaging-framework

Fixed for: product-truth-sheet (wrong pick p181); value-proposition (same-job pair)

Old (397 chars):

> Write a finished messaging framework for a brand or product: main message, three supporting points with proof, the line against the alternative, a block per main audience, the voice, how it flexes by channel, objections answered, and tagline, pitch and boilerplate. Use when a team needs one set of words every page, pitch and post draws from. Sharpest when connected to Jinn's Brand DNA over MCP.

New (593 chars):

> The complete messaging framework a team can use today, for a brand or product: main message, three supporting points with proof, the line against the alternative, a block per main audience, the voice, how it flexes by channel, objections answered, and tagline, pitch and boilerplate. Use when a team needs one set of words every page, pitch and post draws from. For a brand file of products, buyers and proof that writers start from, use product-truth-sheet; for value statements per channel once positioning is set, use value-proposition. Sharpest when connected to Jinn's Brand DNA over MCP.

### product-truth-sheet

Fixed for: messaging-framework (wrong pick p181), value-proposition (wrong pick p220); brand-voice-guide, brand-story (same-job group)

Old (596 chars):

> Write a brand down once: one finished brand context file that every writer, freelancer, agency and assistant starts from. It covers what the brand sells product by product, who buys and what stops them, their own words, how the brand differs from named alternatives, the voice with example lines, what to say and never say, required wording, proof and the look. Drafts from the brand's site, reviews and your notes, sizes itself to the length you ask for, and updates one section at a time. Use when you are tired of re-explaining your brand. Sharpest when connected to Jinn's Brand DNA over MCP.

New (789 chars):

> Stop re-explaining your brand: one finished brand context file that every writer, freelancer, agency and assistant starts from. It writes the brand down once: what it sells product by product, who buys and what stops them, their own words, how the brand differs from named alternatives, the voice with example lines, what to say and never say, required wording, proof and the look. Drafts from the brand's site, reviews and your notes, sizes itself to the length you ask for, and updates one section at a time. For the main message every page draws from, use messaging-framework; for value lines per channel, use value-proposition; for a voice guide alone, use brand-voice-guide; to create or rebuild the brand itself, use brand-story. Sharpest when connected to Jinn's Brand DNA over MCP.

### value-proposition

Fixed for: product-truth-sheet (wrong pick p220), messaging-ab-tester (wrong pick h197); messaging-framework (same-job pair)

Old (371 chars):

> Write finished value proposition statements from one positioning, told to each customer group, buyer or channel (homepage, online store, marketplace listing, shelf tag, email, ad, sales or wholesale pitch), complete and ready to paste. Use when the positioning is set and each audience or channel needs its own words. Sharpest when connected to Jinn's Brand DNA over MCP.

New (588 chars):

> Finished value statements a marketer can paste or hand to a rep today: one positioning told to each customer group, buyer or channel (homepage, online store, marketplace listing, shelf tag, email, ad, sales or wholesale pitch), complete and ready to paste. Use when the positioning is set and each audience or channel needs its own words. For the whole messaging framework, use messaging-framework; for the brand file writers start from, use product-truth-sheet; for versions built to test against each other, use messaging-ab-tester. Sharpest when connected to Jinn's Brand DNA over MCP.

### messaging-ab-tester

Fixed for: value-proposition (wrong pick h197)

Old (518 chars):

> Design a message test that can teach something (an email subject line, a headline, a value line or a post opener), with versions that each make a different bet about why people act, a hypothesis for each, and a plan sized to the audience you have. Then read pasted results and give an honest verdict, including when there is no winner yet. Use when you want message versions to test against each other, how many people a test needs, or a call on which version won. Sharpest when connected to Jinn's Brand DNA over MCP.

New (579 chars):

> A message test that can teach something (an email subject line, a headline, a value line or a post opener): versions that each make a different bet about why people act, a hypothesis for each, and a plan sized to the audience you have. Then read pasted results and give an honest verdict, including when there is no winner yet. Use when you want message versions to test against each other, how many people a test needs, or a call on which version won. For finished value lines to use rather than test, use value-proposition. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-voice-guide

Fixed for: brand-story, product-truth-sheet (same-job group)

Old (423 chars):

> Write a finished brand voice guide: how the brand sounds, how it shifts by audience and channel, the words and moves it never uses and what to say instead, with every rule shown as a write-this-not-that pair and backed by the brand's own words where its writing is on hand. Use when a team, a freelance writer, an agency or an AI assistant needs one page to write from. Sharpest when connected to Jinn's Brand DNA over MCP.

New (558 chars):

> Write a finished brand voice guide: how the brand sounds, how it shifts by audience and channel, the words and moves it never uses and what to say instead, with every rule shown as a write-this-not-that pair and backed by the brand's own words where its writing is on hand. Use when a team, a freelance writer, an agency or an AI assistant needs one page to write from. For the whole brand (story, voice and look), use brand-story; for a brand file of products, buyers and proof, use product-truth-sheet. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-story

Fixed for: brand-voice-guide, product-truth-sheet (same-job group)

Old (493 chars):

> Build a brand's identity and story as one finished foundation document: the brand in one line, its story written out as an About page, a short bio and a one-liner, how it sounds with say-this-not-that pairs, and how it looks (colour, type, photography, a logo brief, packaging) as rules a designer can follow. Use when a new business needs its brand from scratch, or an existing one needs its scattered pieces made into one coherent brand. Sharpest when connected to Jinn's Brand DNA over MCP.

New (635 chars):

> Build a brand's identity and story as one finished foundation document: the brand in one line, its story written out as an About page, a short bio and a one-liner, how it sounds with say-this-not-that pairs, and how it looks (colour, type, photography, a logo brief, packaging) as rules a designer can follow. Use when a new business needs its brand from scratch, or an existing one needs its scattered pieces made into one coherent brand. For a voice guide alone, use brand-voice-guide; to write down the brand you already have for writers and assistants, use product-truth-sheet. Sharpest when connected to Jinn's Brand DNA over MCP.

### competitor-positioning-map

Fixed for: market-map-lite (wrong pick p29)

Old (522 chars):

> Build a finished positioning map of a brand against the rivals the user names: two axes chosen because they split the field, every player placed with its reason and its source, the crowded corner, the open space tested for real buyers, and the one move to make. Also covers a side-by-side comparison table, help choosing axes, and one map per audience. Competitors come from the user, never invented. Use to see where a brand sits and which position is worth claiming. Sharpest when connected to Jinn's Brand DNA over MCP.

New (586 chars):

> See where your brand sits against the rivals you name and which position is worth claiming: a finished positioning map with two axes chosen because they split the field, every player placed with its reason and its source, the crowded corner, the open space tested for real buyers, and the one move to make. Also covers a side-by-side comparison table, help choosing axes, and one map per audience. Competitors come from the user, never invented. For a whole market or category mapped before you know the rivals, use market-map-lite. Sharpest when connected to Jinn's Brand DNA over MCP.

### market-map-lite

Fixed for: competitor-positioning-map (wrong pick p29)

Old (465 chars):

> Map a market or category in one sitting: segments split by a written rule, the real players in each with their own claim and where it came from, where the brand is exposed, and where the opening is, or a plain no clear opening. Use when you need to know who is in a space before a positioning or launch call, not a two-axis plot of rivals you already named, a deep profile of one company or a map of the buyers. Sharpest when connected to Jinn's Brand DNA over MCP.

New (502 chars):

> Map a market or category in one sitting: segments split by a written rule, the real players in each with their own claim and where it came from, where the brand is exposed, and where the opening is, or a plain no clear opening. Use when you need to know who is in a space before a positioning or launch call, not a deep profile of one company or a map of the buyers. For rivals you already named plotted on two axes, use competitor-positioning-map. Sharpest when connected to Jinn's Brand DNA over MCP.

### shoot-brief-builder

Fixed for: storyboard-from-dna (wrong pick p105)

Old (494 chars):

> Turn a product and an idea into a finished photo shoot brief a photographer, stylist or AI image tool can work from without a call: the look locked once, a shot list where every shot has a home, props in and out, the day's order and the delivery specs. Covers a full shoot day, a marketplace listing set (Amazon, Etsy, Shopify), a lifestyle shoot with people, a phone shoot by the founder and an AI image shoot. Use before any stills shoot. Sharpest when connected to Jinn's Brand DNA over MCP.

New (603 chars):

> Turn a product and an idea into a finished photo shoot brief a photographer, stylist or AI image tool can work from without a call: the look locked once so every shot matches, a shot list where every shot has a home, props in and out, the day's order and the delivery specs. Covers a full shoot day, a marketplace listing set (Amazon, Etsy, Shopify), a lifestyle shoot with people, a phone shoot by the founder and an AI image shoot. Use before any stills shoot, by camera or AI render. For a shot-by-shot board for a video, use storyboard-from-dna. Sharpest when connected to Jinn's Brand DNA over MCP.

### storyboard-from-dna

Fixed for: shoot-brief-builder (wrong pick p105), video-ad-plan (wrong pick b228)

Old (347 chars):

> Turn a video concept into a shot-by-shot storyboard carrying brand identity, with a continuity spine held across shots. Use before a shoot or AI-video render. Not `shoot-brief-builder` (shoot-day brief); not `on-brand-artifact-builder` (HTML artifact); not `ugc-script-writer` (spoken script). Sharpest when connected to Jinn's Brand DNA over MCP.

New (544 chars):

> Turn a video concept into a shot-by-shot storyboard carrying brand identity: every shot numbered so a director, editor or AI-video tool can follow it without a call, with a continuity spine held across shots. Use before a video shoot or AI-video render. Not ugc-script-writer (spoken script) or on-brand-artifact-builder (HTML artifact). For a stills photo shoot or AI image shoot, use shoot-brief-builder; for paid video ads planned with hooks, script and claim sources, use video-ad-plan. Sharpest when connected to Jinn's Brand DNA over MCP.

### video-ad-plan

Fixed for: storyboard-from-dna (wrong pick b228)

Old (458 chars):

> Plan short video ads that only say what the brand can back up: for each ad the hook with variants to test, the script line by line with the on-screen text, the shot list, the sound, and the source of every claim spoken or shown. Use when you need paid video ads (TikTok, Reels, Shorts, YouTube, LinkedIn) planned so a team or an editor can make them, not a creator's UGC script or a frame-by-frame board. Sharpest when connected to Jinn's Brand DNA over MCP.

New (506 chars):

> Plan short video ads that only say what the brand can back up: for each ad the hook with variants to test, the script line by line with the on-screen text, the shot list, the sound, and the source of every claim spoken or shown. Use when you need paid video ads (TikTok, Reels, Shorts, YouTube, LinkedIn) planned so a team or an editor can make them, not a creator's UGC script. For a frame-by-frame board with the look locked, use storyboard-from-dna. Sharpest when connected to Jinn's Brand DNA over MCP.

### ad-copy-variants

Fixed for: hook-and-lede-writer (wrong pick p51); ad-teardown (its existing neighbour)

Old (394 chars):

> Write a testable set of paid-ad copy for a named platform (Meta, Google Search, TikTok or LinkedIn): variants that each bet on a different angle, counted against the platform's limits, in the brand's voice, with claims a platform or a lawyer would not reject. Use when you need ad copy to load and test, not a critique of someone else's ad. Sharpest when connected to Jinn's Brand DNA over MCP.

New (487 chars):

> Write a testable set of paid-ad copy for a named platform (Meta, Google Search, TikTok or LinkedIn): variants that each bet on a different angle, counted against the platform's limits, in the brand's voice, with claims a platform or a lawyer would not reject. Use when you need ad copy to load and test. For ranked openings for a post, video, email or page, use hook-and-lede-writer; to take apart someone else's ad, use ad-teardown. Sharpest when connected to Jinn's Brand DNA over MCP.

### hook-and-lede-writer

Fixed for: ad-copy-variants (wrong pick p51)

Old (645 chars):

> Write ranked hook-and-opening pairs for one piece (the count the ask gives, ten when it gives none), best first, each with a one-line reason it works: every hook answers the question the piece is about, in the brand's own register, promising only what the piece can pay off. Works for a blog post, newsletter, a video's spoken first line or short script, an email subject, preview and first lines, a landing-page headline and subhead, or a post's first line, and can say which openings your material backs or score a hook you wrote. Use when choosing how to open before the piece is written. Sharpest when connected to Jinn's Brand DNA over MCP.

New (715 chars):

> Write ranked hook-and-opening pairs for one piece (the count the ask gives, ten when it gives none), best first, each with a one-line reason it works: every hook answers the question the piece is about, in the brand's own register, promising only what the piece can pay off. Works for a blog post, newsletter, a video's spoken first line or short script, an email subject, preview and first lines, a landing-page headline and subhead, or a post's first line, and can say which openings your material backs or score a hook you wrote. Use when choosing how to open before the piece is written. For paid-ad copy fitted to a platform's limits, use ad-copy-variants. Sharpest when connected to Jinn's Brand DNA over MCP.

### seo-content-brief

Fixed for: aeo-formatter (no pick h110; its existing neighbour)

Old (563 chars):

> Write a finished SEO content brief a writer can draft from today: which page to write or update for a search term, what the searcher wants, what the pages ranking now cover and miss, the angle that beats them, title and meta description with character counts, a heading-by-heading outline with word targets, internal links and the sources read. One keyword or a batch of up to 20, ranked. Uses web search only, never invented search volumes. Use when deciding what to write to rank and handing it to a writer. Sharpest when connected to Jinn's Brand DNA over MCP.

New (642 chars):

> Write a finished SEO content brief per search term that a writer can draft from today: which page to write or update, what the searcher wants, what the pages ranking now cover and miss, the angle that beats them, title and meta description with character counts, a heading-by-heading outline with word targets, internal links and the sources read. One keyword or a batch of up to 20, ranked. Uses web search only, never invented search volumes. Use when deciding what to write to rank and handing it to a writer. For rewriting a page that already exists for AI answers, use aeo-formatter. Sharpest when connected to Jinn's Brand DNA over MCP.

### agent-access-checker

Fixed for: agent-readiness-checker (same-job pair)

Old (523 chars):

> Check whether AI assistants and their crawlers can reach and read a site: a verdict for each named crawler from robots.txt and a live request as that crawler, whether llms.txt exists and is well formed, whether the raw page carries real content without JavaScript, and the exact fixes, ranked and ready to paste. Use when someone asks 'can ChatGPT see our site', wants to block AI training but stay in AI answers, or wants an access check before any AI-visibility work. Sharpest when connected to Jinn's Brand DNA over MCP.

New (613 chars):

> Check whether AI assistants and their crawlers can reach and read a site: a verdict for each named crawler from robots.txt and a live request as that crawler, whether llms.txt exists and is well formed, whether the raw page carries real content without JavaScript, and the exact fixes, ranked and ready to paste. Use when someone asks 'can ChatGPT see our site', wants to block AI training but stay in AI answers, or wants an access check before any AI-visibility work. For whether assistants understand the site once they are in, use agent-readiness-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### agent-readiness-checker

Fixed for: agent-access-checker (same-job pair)

Old (530 chars):

> Check whether AI assistants can make sense of a site once they reach it: is the llms.txt accurate and specific, does structured data cover the pages that matter, does the brand name itself the same way everywhere, does the site advertise an agent endpoint, and is the content shaped so an assistant can lift answers from it. Returns a verdict, a short scorecard and paste-ready fixes ranked by impact. Use when a site is reachable but nobody knows if assistants read it right. Sharpest when connected to Jinn's Brand DNA over MCP.

New (603 chars):

> Check whether AI assistants can make sense of a site once they reach it: is the llms.txt accurate and specific, does structured data cover the pages that matter, does the brand name itself the same way everywhere, does the site advertise an agent endpoint, and is the content shaped so an assistant can lift answers from it. Returns a verdict, a short scorecard and paste-ready fixes ranked by impact. Use when a site is reachable but nobody knows if assistants read it right. For whether AI crawlers are allowed in at all, use agent-access-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### citability-checker

Fixed for: aeo-formatter (same-job pair); brand-voice-checker (its existing neighbour)

Old (346 chars):

> Paste a post or article for a 0-100 citability score plus a per-dimension breakdown (extractable answers, sourced claims, structure, entity clarity). Use when asking will an answer engine cite this. Scores citability, not AI-tells (brand-voice-checker) or sourcing (claim-provenance-checker). Sharpest when connected to Jinn's Brand DNA over MCP.

New (472 chars):

> Find out whether an answer engine would quote your post or article: a 0-100 citability score plus a per-dimension breakdown (extractable answers, sourced claims, structure, entity clarity), with every passage that costs it a citation quoted and fixed. Use when asking will an answer engine cite this. For a rewrite that makes the page quotable, use aeo-formatter; for whether it reads like AI, use brand-voice-checker. Sharpest when connected to Jinn's Brand DNA over MCP.

### aeo-formatter

Fixed for: citability-checker (same-job pair), seo-content-brief (h110 neighbour)

Old (344 chars):

> Paste an existing page (or URL) for a rewrite built for answer-engine extraction: answer-first sections, definition blocks, sourced claims, schema recs. Retrofits a page for AI citation — not scoring (citability-checker), a manifest (llms-txt-generator), or new content (seo-content-brief). Sharpest when connected to Jinn's Brand DNA over MCP.

New (393 chars):

> Your existing page (or URL) rewritten for answer-engine extraction: answer-first sections, definition blocks, sourced claims, schema recs. Retrofits a page for AI citation, not a manifest (llms-txt-generator). For a score of how quotable a page is, use citability-checker; to plan a new page that does not exist yet, use seo-content-brief. Sharpest when connected to Jinn's Brand DNA over MCP.

### positioning-audit

Fixed for: brand-messaging-audit (same-job pair)

Old (643 chars):

> Judge whether a brand's positioning works and rewrite it when it does not: who it is for, what a buyer would use instead, what is truly different, the proof behind it, and whether the words a buyer meets first say so. Returns a plain verdict, the one cause behind the trouble with the line that shows it, and when needed a rewrite in the form the ask names (a one-line pitch by default, a hero or a positioning statement when asked) in different directions with one recommended. Use when you want to know if the position itself holds, not whether copy matches a strategy you already trust. Sharpest when connected to Jinn's Brand DNA over MCP.

New (675 chars):

> Judge whether a brand's positioning works and rewrite it when it does not: who it is for, what a buyer would use instead, what is truly different, the proof behind it, and whether the words a buyer meets first say so. Returns a plain verdict, the one cause behind the trouble with the line that shows it, and when needed a rewrite in the form the ask names (a one-line pitch by default, a hero or a positioning statement when asked) in different directions with one recommended. Use when you want to know if the position itself holds. For whether live copy carries a strategy you already trust, use brand-messaging-audit. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-messaging-audit

Fixed for: positioning-audit (same-job pair)

Old (344 chars):

> Audit a brand's existing marketing copy — homepage, deck, one-pager, about page — against its own strategy and voice, scored for pillar coverage, voice violations, off-strategy drift, and gaps, with prioritized fixes. Use when you have real copy and want to know how well it holds the line. Sharpest when connected to Jinn's Brand DNA over MCP.

New (438 chars):

> Find out how well your live marketing copy holds your own strategy and voice: an audit of a brand's existing homepage, deck, one-pager or about page, scored for pillar coverage, voice violations, off-strategy drift, and gaps, with prioritized fixes. Use when you have real copy and want to know how well it holds the line. For whether the position itself works, use positioning-audit. Sharpest when connected to Jinn's Brand DNA over MCP.

### positioning-one-pager

Fixed for: launch-positioning (same-job pair)

Old (471 chars):

> Write a finished, standing positioning one-pager: what the product is and who it is for, the real alternatives a buyer weighs (doing nothing included), what each one genuinely does well and where it falls short for this buyer, the gap they leave, where the brand stands in it, the proof behind that, and when to revisit. Use when a team needs the reference doc it keeps, not a launch brief, a copy audit or a 2x2 map. Sharpest when connected to Jinn's Brand DNA over MCP.

New (507 chars):

> Write a finished, standing positioning one-pager: what the product is and who it is for, the real alternatives a buyer weighs (doing nothing included), what each one genuinely does well and where it falls short for this buyer, the gap they leave, where the brand stands in it, the proof behind that, and when to revisit. Use when a team needs the reference doc it keeps, not a copy audit or a 2x2 map. For positioning one launch, use launch-positioning. Sharpest when connected to Jinn's Brand DNA over MCP.

### launch-positioning

Fixed for: positioning-one-pager (same-job pair)

Old (454 chars):

> Write a finished positioning brief for a product, feature or company launch: the one-liner, who it is for and not for, what buyers use instead, the wedge, the enemy, proof pillars with their proof, and a short list of what is not yet true. Also gives three to five positioning directions to choose from, or a verdict on a wedge or one-liner someone already has. Use before any launch copy is written. Sharpest when connected to Jinn's Brand DNA over MCP.

New (537 chars):

> Write a finished positioning brief for a product, feature or company launch: the one-liner, who it is for and not for, what buyers use instead, the wedge, the enemy, proof pillars with their proof, and a short list of what is not yet true. Also gives three to five positioning directions to choose from, or a verdict on a wedge or one-liner someone already has. Use before any launch copy is written. For the standing positioning doc the whole brand keeps, use positioning-one-pager. Sharpest when connected to Jinn's Brand DNA over MCP.

### content-ideas

Fixed for: marketing-ideas-shortlist (same-job pair)

Old (582 chars):

> Give a brand a batch of content ideas it can make: posts, videos, newsletter issues and blog topics, each with a working title, its format, platform and size, the first line written in the brand's voice, and the point the reader keeps and why they would stop. Most are ready to make now. Ideas come in a spread of shapes, never one formula repeated, with the ones to make first. Use when someone wants ideas to pick from for a week, a month, a platform or a moment, not a ranked strategy, a dated calendar or the finished posts. Sharpest when connected to Jinn's Brand DNA over MCP.

New (669 chars):

> Give a brand a batch of content ideas it can make: posts, videos, newsletter issues and blog topics, each with a working title, its format, platform and size, the first line written in the brand's voice, and the point the reader keeps and why they would stop. Most are ready to make now. Ideas come in a spread of shapes, never one formula repeated, with the ones to make first. Use when someone wants ideas to pick from for a week, a month, a platform or a moment, not a ranked strategy, a dated calendar or the finished posts. For marketing moves of any kind costed for your budget, use marketing-ideas-shortlist. Sharpest when connected to Jinn's Brand DNA over MCP.

### marketing-ideas-shortlist

Fixed for: content-ideas (same-job pair)

Old (490 chars):

> Give a business a short, ranked list of marketing ideas it can actually afford and staff: each named by what happens, resting on a fact about this business, with the first small test costed in cash and hours, what counts as working and when to check, plus the two to start this month and what was cut and why. Use when someone wants a few ideas that fit their size and budget, not a library of tactics, a campaign brief or a dated plan. Sharpest when connected to Jinn's Brand DNA over MCP.

New (546 chars):

> Give a business a short, ranked list of marketing ideas it can actually afford and staff: each named by what happens, resting on a fact about this business, with the first small test costed in cash and hours, what counts as working and when to check, plus the two to start this month and what was cut and why. Use when someone wants a few ideas that fit their size and budget, not a library of tactics, a campaign brief or a dated plan. For topics to post, film or publish, use content-ideas. Sharpest when connected to Jinn's Brand DNA over MCP.

### battlecard-generator

Fixed for: competitor-profiler (same-job pair)

Old (539 chars):

> Build a one-page sales battlecard against one named competitor, or against doing nothing: a 30-second version, what to say first, where we win, where they win and where it is close, early questions, objection replies that concede what is true, a side-by-side table with a verdict per row, and when to walk away. Every fact about the rival carries its source and date. Use when a rep, a founder or a team is about to meet that rival in a deal, a stockist meeting or a customer question. Sharpest when connected to Jinn's Brand DNA over MCP.

New (614 chars):

> Build a one-page sales battlecard against one named competitor, or against doing nothing: a 30-second version, what to say first, where we win, where they win and where it is close, early questions, objection replies that concede what is true, a side-by-side table with a verdict per row, and when to walk away. Every fact about the rival carries its source and date. Use when a rep, a founder or a team is about to meet that rival in a deal, a stockist meeting or a customer question. For a full sourced research profile of one rival, use competitor-profiler. Sharpest when connected to Jinn's Brand DNA over MCP.

### competitor-profiler

Fixed for: battlecard-generator (same-job pair)

Old (541 chars):

> Build a finished, sourced profile of one named competitor: what it claims, who it sells to, what it sells and charges, its proof, how it finds buyers, what its customers praise and complain about, where it genuinely wins and the one tension in its story. Every finding carries its source, its date and how sure it is. Also answers a single question about one rival (what they charge, what reviewers say) and refreshes an earlier profile. Use for depth on one rival, not a map of several. Sharpest when connected to Jinn's Brand DNA over MCP.

New (605 chars):

> Build a finished, sourced profile of one named competitor: what it claims, who it sells to, what it sells and charges, its proof, how it finds buyers, what its customers praise and complain about, where it genuinely wins and the one tension in its story. Every finding carries its source, its date and how sure it is. Also answers a single question about one rival (what they charge, what reviewers say) and refreshes an earlier profile. Use for depth on one rival, not a map of several. For a card a rep uses in a live deal, use battlecard-generator. Sharpest when connected to Jinn's Brand DNA over MCP.

### know-your-brand-dna

Fixed for: brand-context-injector (same-job pair)

Old (307 chars):

> Read a brand's Jinn Brand DNA back to you — identity, voice, positioning angle, and strategy layer — and confirm your MCP connection works. Use this first, right after connecting to Jinn, to verify the token and see what the other skills will ground on. Sharpest when connected to Jinn's Brand DNA over MCP.

New (485 chars):

> See what Jinn knows about your brand and confirm your connection works: a plain readback of the brand's Jinn Brand DNA (identity, voice, positioning angle, and strategy layer) plus your token's plan and reachable brands. Use this first, right after connecting to Jinn, to verify the token and see what the other skills will ground on. For wiring the brand into a project so every session starts with it, use brand-context-injector. Sharpest when connected to Jinn's Brand DNA over MCP.

### brand-context-injector

Fixed for: know-your-brand-dna (same-job pair)

Old (597 chars):

> Wire a brand's context into a project once: register the Jinn connection in the user's agent (Claude Code or any MCP client), or fall back to the brand's own site, llms.txt, brand.json or the user's own notes, then write one dated stanza into the project's CLAUDE.md or AGENTS.md that gives every later session the brand's voice, words, look, products and gaps, and where the live record is. Use when starting a project on a brand or refreshing an old stanza. Wires the connection; it is not a DNA readback, a site audit or an llms.txt writer. Sharpest when connected to Jinn's Brand DNA over MCP.

New (657 chars):

> Wire a brand's context into a project once: register the Jinn connection in the user's agent (Claude Code or any MCP client), or fall back to the brand's own site, llms.txt, brand.json or the user's own notes, then write one dated stanza into the project's CLAUDE.md or AGENTS.md that gives every later session the brand's voice, words, look, products and gaps, and where the live record is. Use when starting a project on a brand or refreshing an old stanza. Wires the connection; it is not a site audit or an llms.txt writer. For a readback of what Jinn knows about the brand, use know-your-brand-dna. Sharpest when connected to Jinn's Brand DNA over MCP.

### ad-teardown

Fixed for: swipe-brief-builder (same-job pair); ad-copy-variants (its existing neighbour)

Old (393 chars):

> Take apart ads you already have (one ad, a handful from one advertiser, or a few rivals side by side): what each ad is betting on, its hook, angle, proof, offer, call to action and format, what to borrow and what to leave, and what to test next. Use when you want to understand someone's creative, not write new copy or map a whole market. Sharpest when connected to Jinn's Brand DNA over MCP.

New (505 chars):

> Take apart ads you already have (one ad, a handful from one advertiser, or a few rivals side by side): what each ad is betting on, its hook, angle, proof, offer, call to action and format, what to borrow and what to leave, and what to test next. Use when you want to understand someone's creative, not map a whole market. For one creative brief built from several reference ads, use swipe-brief-builder; for a new set of ad copy, use ad-copy-variants. Sharpest when connected to Jinn's Brand DNA over MCP.

### swipe-brief-builder

Fixed for: ad-teardown (same-job pair)

Old (343 chars):

> Turn 3 reference ads into ONE structured creative brief — concept, visual direction, copy angle, format, and CTA — one coherent direction, not three teardowns. Use when you have swipe-file inspiration and need a brief before writing copy. Free front door to Jinn's ad-intelligence Library. Sharpest when connected to Jinn's Brand DNA over MCP.

New (397 chars):

> Turn 3 reference ads into ONE structured creative brief: concept, visual direction, copy angle, format, and CTA in one coherent direction, not three teardowns. Use when you have swipe-file inspiration and need a brief before writing copy. Free front door to Jinn's ad-intelligence Library. For taking each ad apart on its own, use ad-teardown. Sharpest when connected to Jinn's Brand DNA over MCP.

## Test lines changed, and why

Each wrong first pick was read against both skills' descriptions and bodies. Where the picked skill turned out to be a fair answer, the test line was changed instead of bending a description to win it.

| Line | File | Change | Why |
|------|------|--------|-----|
| p29 | `prompts.jsonl` | expected `competitor-positioning-map` → `market-map-lite`; `competitor-positioning-map` added to acceptable | The request names no rivals and asks how "the whole market clusters". `competitor-positioning-map` takes its rivals from the user and plots them on two axes. `market-map-lite` splits a category into segments and finds the opening. The first pick was the right one. |
| p44 | `prompts.jsonl` | `calendar-planner` added to acceptable | `content-rotation` shares one feed between properties, which its body defines as products, offers, services and locations. Four brand accounts are four feeds. `calendar-planner` plans across accounts ("a brand account and a founder account have different jobs"), so it is a fair answer. Rotation stays the expected skill because "posting mix" is its word. |
| p78 | `prompts.jsonl` | `calendar-planner` moved from rejected to acceptable; reason rewritten | A blog and a newsletter are channels, not properties sharing a feed, so rotating between them is not what `content-rotation` does. A seven-day dated calendar is a fair answer, so rejecting it was wrong. |
| p51 | `prompts.jsonl` | `hook-and-lede-writer` and `video-ad-plan` added to acceptable | The ad-copy-variants body never mentions hooks; on TikTok it writes the one ad text line. `hook-and-lede-writer` writes "a video's spoken first line", and `video-ad-plan` writes "the hook with variants to test". Both are fair answers for "TikTok ad hooks". |
| b228 | `prompts-blind.jsonl` | `video-ad-plan` added to acceptable | A promo video is usually an ad. `video-ad-plan` hands an editor the script, shot list and sound for each ad, which is a fair answer to a scene-by-scene outline for an editor. `storyboard-from-dna` stays the expected skill. |
| h04 | `prompts-hard.jsonl` | `pre-post-check` added to acceptable | The draft is a social post about to be published. Step 6 of `pre-post-check` applies the brand's formatting, voice and banned-word rules to exactly that case, so it is a fair second. `brand-guardrails-review` stays the expected skill because the ask is about voice. |
| p30 | `prompts.jsonl` | `pre-post-check` added to acceptable | The same request as h04, a draft LinkedIn post checked against the voice before publishing, so it gets the same ruling. |
| h388 | `prompts-hard.jsonl` | `pre-post-check` added to acceptable | A finished Reel caption and cover, with on-brand wording and allowed claims: `pre-post-check` checks every word on the image, the brand's banned words, and body-effect claims on a social post. |

Wrong picks put down to the description and fixed there, with the test line left alone: p105 (`storyboard-from-dna` did not say video only), p181 and p220 (`product-truth-sheet` opened on "write a brand down once", which collides with "one source of words" and per-channel statements), h197 (`value-proposition` did not hand test versions to `messaging-ab-tester`), and h404 (`product-launch-playbook` did not hand dated content slots with an hours check to `calendar-planner`; that skill's own "try this" example is almost the same request).

**h110 is not explained.** The description already said "a batch of up to 20, ranked", and the request ("eight search terms … rank them and write a brief for each") matches it. The opening now says "a brief per search term" and the description names aeo-formatter as its neighbour. Only a re-run would show whether a no-pick still happens; the benchmark was not run.

h288 (`comment-replies` picked as `peanut-gallery:linkedin-comments`, a skill outside this catalog) is outside the brief and was left alone.

## Merge candidates

No pair is the same job across the board. The Deliverable and "Not this skill" lines were compared for every pair, and the ask tables for agent-access-checker and agent-readiness-checker, brand-context-injector and know-your-brand-dna, launch-positioning and positioning-one-pager, the brand-voice-guide, brand-story and product-truth-sheet trio, and brand-guardrails-review and pre-post-check. On that reading every same-job pair produces a different deliverable for the same request: reach vs understanding, score vs rewrite, readback vs wiring, teardown per ad vs one brief, a rep's card vs a research profile, a standing doc vs a launch brief, how the brand sounds vs creating the brand vs writing down the brand that exists.

One overlap only applies to one kind of piece: **`brand-guardrails-review` and `pre-post-check` on a finished social post.** For "check this caption before it posts", both return a verdict, the clean copy in full and a table of changes. Both apply the brand's banned words and voice rules, and both deal with claims. What differs is the lens: `pre-post-check` checks facts against the product record, while `brand-guardrails-review` checks against voice and strategy rules. On long copy and on pieces other than social posts they stay distinct. Worth a decision: either take the voice and banned-word step out of `pre-post-check` step 6 and hand it to `brand-guardrails-review`, or say plainly that `pre-post-check` is the one last-minute check for social posts. Both skills were left as they are.

The next-closest pair, `launch-positioning` and `positioning-one-pager`, is not a merge candidate. Their ask tables produce different pages: launch directions, wedge and enemy in one, alternatives credited fairly with a revisit date in the other.

## Sibling lines checked

Every line with the same pair and shape was checked so that the file does not contradict itself. Lines with `brand-guardrails-review` and `pre-post-check` on a social post now allow both (h162 and p198 already did). h229 (a landing page) and h230 (an ad set judged against brand rules) keep `pre-post-check` rejected, because the overlap applies only to social posts. Rotation lines where the products really do share one feed (h325, h326) keep `calendar-planner` rejected, and calendar lines built from one positioning line (p77, h27) keep `content-rotation` rejected. Market-map lines with no rivals named (p108, p132, h333, h334) and positioning-map lines with named rivals (p133, h335, h336) already agree with the p29 ruling.

## Not updated

The "states it" columns and header counts in `close-pairs.md` are now out of date for these 38 skills and were left alone. The benchmark was not re-run.

## Note on where the neighbour clause sits

The brief says each description should end with the neighbour clause. All 85 descriptions end with the house closer ("Sharpest when connected to Jinn's Brand DNA over MCP."), and `skill-health` checks for it with `endsWith`. The neighbour clause therefore sits just before the closer. Moving it to the very end is a one-line change per skill, but it would add 38 closer warnings.
