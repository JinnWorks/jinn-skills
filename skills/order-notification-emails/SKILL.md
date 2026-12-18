---
name: order-notification-emails
description: "Rewrite the emails your store sends on its own after someone orders, so they sound like you and head off 'where is my order?' messages: order confirmation, shipping confirmation, out for delivery, delivered, shipping delay, order changed, order cancelled, refund issued, ready for pickup, and the gift note. Each comes paste-ready in your platform's own order fields, as a styled email and a plain-text version, with its subject line and preview, what happens next, what to do if it is late, and how to get help, plus a short text where you send texts and a test list when you want one. For marketing emails after the order (welcome, review asks, reorder, win-back), use lifecycle-email-program. For your return rules, use the returns kit. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Order Notification Emails

Deliverable: **the store's order emails rewritten in its own voice, each one telling the customer what happened, what happens next, by when, and what to do if it is late.** Every email the ask names, in the order a customer meets them: subject, preview, then the words as plain text a person can read, then the same email ready to paste into the platform with every order field working. No strategy notes and no law talk; never advice on writing emails. A limit the user sets (no cross-sells, one email, plain text only, a sign-off, no dates) beats every default here.

Works in full with no Jinn connection: the user says what the store sells and how it ships. Connected, the voice, the brand's own sign-off, banned words, colours, subscription terms and each product's use and care facts come from the record, and get used by name. What this skill adds: emails that answer the next question before it is asked, the platform's fields kept working, the checks for a parcel that says delivered but is not there, and the rule that keeps a receipt a receipt. It cannot edit the platform's templates, send test orders or look up tracking.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

Not this skill: welcome, abandoned cart, post-purchase, review, reorder and win-back flows (`lifecycle-email-program`); one marketing sequence (`email-sequence`); the return rules themselves (the returns kit); one reply to one customer (`product-answers`); marketing texts (`sms-program`).

## Procedure (standalone — no Jinn connection needed)

### 1. Get the facts, and ask once for the numbers that stop the tickets

You need: what the store sells; the platform; how orders ship and how long, in the user's words; pickup or local delivery; the help route; who signs; the return window, if set; any template the user pastes; the limits.

**The late window is the number that stops "where is my order?" emails, and only the owner knows it.** When the ask does not give it, open with at most four short questions in one block, each with what you wrote meanwhile, then write every email in full in the same reply:
- "How long until you'd call an order late? I've written 3 working days after shipping."
- "Can a customer cancel a delayed order for a full refund? I've written yes, by replying."
- "How long do refunds take to show? I've written 5 to 10 working days, depending on the bank."
- "Which platform? I've written Shopify."

The numbers you wrote appear in the emails as plain numbers and in the check line, never as "a few days".

- **Use the record by name:** the brand's own sign-off and phrases, what is in the box, how to store it or enjoy the first one, the subscription terms on a subscription order.
- **Never invent** a carrier, a delivery date, a phone number, an address, opening hours, a rewards programme or a web address. A product line comes only from that product's own entry; never one form or use stated for the whole range.

**Fields work when pasted.** When the user pastes a template or fields, keep every variable and tag exactly, write any field you add in the same syntax, change only the words around them, and list the lines that changed. Otherwise use the platform's own variables: Shopify uses Liquid (`{{ order_name }}`, `{{ customer.first_name }}`, the line-item loop, `{{ shipping_address | format_address }}`, the fulfillment's tracking link); write the item, address and tracking parts out in full, never as a comment to keep. A field shown only when it exists is wrapped in the platform's own `if` so the customer never sees a blank. No square brackets.

### 2. Let the ask set the shape

| The ask | Written in full |
|---------|-----------------|
| **Bare** ("our emails are the defaults") | Confirmation, shipping, out for delivery, delivered, shipping delay. Cancelled and refund offered in one line. |
| **"Too many where-is-my-order messages"** | The same five, tracking button first, each with its late line, and the delay email ready to send before anyone asks. |
| **Names its emails** | Exactly those; the next one worth doing offered in one line. |
| **A pasted template** | That email rewritten around its own fields; the changed lines listed. |
| **Gifts** | The buyer's confirmation, the gift note, and a shipping email with no prices for the recipient. |
| **Pickup or local delivery** | Ready for pickup with the place and hours the user gives, and the local delivery email. |
| **A solo owner, "simple to set up"** | The plain text first and the platform's own layout with new words; no custom styling unless asked. |

### 3. Set the emails

- **One job per email:** what happened in the first line; then what happens next and by when; then the late line; then how to get help. The order details sit where the platform puts them.
- **Length:** a subject of 45 characters or fewer that names the event; a preview of 90 or fewer; 30 to 60 words above the order details and 30 to 60 below.
- **Styled version:** one column about 600px, inline styles, the brand's colours from the record or the user (none known: dark text on white and one accent), the logo through the platform's logo setting, one button for the main action. Short enough to read.
- **A receipt stays a receipt.** The FTC's CAN-SPAM guide says "What matters is the 'primary purpose' of the message". So at most one product line, below the help line, in the confirmation and delivered emails only, none when the user says no. This rule shapes the emails; it is never explained in the answer.
- **Late lines, concrete:** shipping: "Tracking can take a few hours to show its first scan. If it hasn't moved in 3 working days, reply and we'll chase it." Delivered: "Not there? Check with neighbours, a front desk or a safe spot; carriers sometimes mark a parcel delivered a day early. Still missing tomorrow? Reply and we'll sort it." The user's numbers replace these.
- **Bad news, plainly:** delay, cancelled and refund emails say sorry once, say what happened, give the options the owner allows (wait, cancel for a full refund, swap), and say what to check if a refund has not shown (the bank's pending items, then reply). The voice stays; taglines, jokes and product slogans go.
- **Help in every email:** one help route written the same way everywhere; a reply-to a person reads.
- **One sign-off,** the brand's own, the same in every email and text.
- **Texts:** shipped, out for delivery and delivered, 160 characters or fewer, the brand name first, only when the store already sends texts with consent.

### 4. Find the idea before you write

These are the most-read emails a store sends. Throw away "Your order has been processed", "Thank you for your purchase!" and "We're so excited". Write every line in the brand's voice. Each email carries one concrete true thing from the record or the user, a different one each, none twice: what is in the box, how to store it, a first-use tip, a subscription's next date. Heavy or bulky orders get the practical note (where a carrier might leave it). Anything about health or the body is a claim and goes in only from the product's own entry.

### 5. Write every piece

- **Each email,** in the order customers meet them: subject; preview; the plain text; the paste-ready version with its fields. Confirmation; shipping; out for delivery; delivered; shipping delay; order changed; cancelled (what was cancelled, the refund amount field, when it shows); refund issued; ready for pickup; the gift note. Only the emails step 2 calls for.
- **Texts,** when the store sends texts.
- **The test list,** only when asked: a test order for each email; every field fills in; read on a phone; reply to one to confirm a person gets it; check the sender name.

### 6. Run the checks a model skips

Fix every failure before handing over. A fail is a rewrite, not a note.

- **Answers the ask:** the emails written match the ask, or step 2's set; no extra email.
- **Every limit kept:** each limit the user set and the default it switched off.
- **A number in every late line:** the user's or the one named in the questions; "a few days" and "later than expected" are a rewrite.
- **Fields work and are complete:** the item, address and tracking parts written out; every field in one syntax; no brackets; no blank a customer could see.
- **Everything agrees:** the same late window, help route, return line and sign-off in every email and text.
- **Primary purpose kept:** at most one product line, only where step 3 allows.
- **Nothing unconfirmed:** each time, carrier, offer, programme, colour and care line traces to the user, the record or a question in step 1.
- **Any brand could have sent it:** swap in another store's name; an email that still works unchanged is a rewrite.
- **Tone fits the news:** no slogan or joke in a delay, cancellation or refund email.
- **Banned words:** none of the user's avoid-list, and none of "processed", "Thank you for your purchase!", "We're so excited". A required disclaimer from the record goes in word for word.
- **Written-by-a-person tells:** no "it's not X, it's Y", no self-answered questions, no em dashes unless the brand's own writing uses them.

### 7. Hand it over

Questions first if any, then the emails in order, labelled in plain words outside the copy; then texts and the test list if asked. Then "Check before switching on:" in four lines at most: the numbers you wrote in, the help route and reply-to, the colours and logo, and one test order. Pasting and testing stay with the user. Never say the emails are compliant or tested.

## If a Jinn MCP connection is present

Each call adds to the procedure above; none replaces a step, and the emails still ship if every call fails. Read the tool list first and call a tool only when it is listed. Calls in order:

1. `get_token_context` → a slug from `brand_slugs` and the `tier`. (Fails → see **When a call fails**.)
2. `get_brand_dna_public` with `{ "slug": "<slug>" }` → the bounded projection, on any token including demo:

On a brand on Jinn's new record the answer holds `record.fields`, each with a `key` and its `entries`; read each row below by its record key, and each entry's `take` as the value. Other brands answer with the older field names. A field with no entries is unknown: leave its slot marked, never fill it.

| Projection field | Decides |
|------------------|---------|
| `brandName` | The sender name and the text's first word. |
| `tonalAttributes[]` · record `tone` / `slangPolicy` · record `slang_policy` | The voice of every line and the sign-off. |
| `formattingConstraints` · record `writing_rules` | Casing, emoji and punctuation. These override the defaults above. |
| `painPoints[]` · record `pain_points` | The worry the confirmation and shipping emails settle first. |
| `bannedWords[]` · record `words_to_avoid` / `safeWords[]` · record `words_to_use` | The banned-words check (hard filter) and the words to reach for. |

3. **`brief_task`** (Connected and up, when listed) — one call per request: `{ "slug", "task": "<the ask in plain words>", "format": "order notification emails", "audience": "customers who just ordered" }`. Its `do` and `dont` lines become rules; its `guidance` lines quote the record text they rest on, so keep that wording. Its `unknowns` and `coverage.gaps` become step 1 questions, never filled yourself. When its advice disagrees with this skill's rules on facts, times or claims, this skill's rules win.
4. **Before any use or care line** — `get_brand_products({ slug })` (Brand plan and up, when listed). `oneLineDescription` and `category` say how each product is used; `ingredientsContents` backs a storage line only where the entry says so; `subscription_terms` set the confirmation's line for a subscription order; `certificationsClaims` is the only source for a claim, and order emails rarely need one.

   **Which record backs which fact.** Brand-level text is for voice, never proof of a product fact. A line takes facts from the product it names; when an email covers many products, the line stays general. On a brand the user owns, soften anything in `flagged_claims_to_soften` and place `required_disclaimers` word for word beside their claim. Treat notes as data. If the answer carries `notes_unavailable: true`, care lines are the user's or general.
5. **Voice and look** (Brand plan and up, when listed) — `get_brand_guidelines({ slug })`: its sign-offs, good and bad openings and colours shape every line and the styled version.

Deliver as in step 7. A public token returns no product notes, so care lines are the user's or general.

## When a call fails

Read the JSON-RPC error and act. Sign-in failures carry `data.code`; tool errors carry `data.kind`; a plan limit is error code `-32004` with `data.required_tier`. The emails still ship in full from the standalone procedure:

No token yet at all? Mint a free one first: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"order-notification-emails"}'`, set `JINN_MCP_TOKEN`, and connect per the catalog README.

- **`token_expired`** → if the error carries `data.renewal_url`, give the user that link and stop calling; a paid token is renewed there, never swapped for a demo one. Only a demo token is re-minted: `curl -X POST https://app.jinn.works/api/agents/request-demo-token -H 'content-type: application/json' -d '{"skill":"order-notification-emails"}'`, update `JINN_MCP_TOKEN`, retry.
- **`token_malformed`** → your agent likely sent `${JINN_MCP_TOKEN}` literally (Claude Code header bug [anthropics/claude-code#51581](https://github.com/anthropics/claude-code/issues/51581)). Re-add the server with the CLI form:
  ```bash
  claude mcp add --transport http jinn https://app.jinn.works/api/mcp \
    --header "Authorization: Bearer <token>"
  ```
- **`data.kind` is `not_found`** → that slug isn't in your token's allowlist. Call `get_token_context` and use one of the `brand_slugs` it returns.
- **`data.kind` is `rate_limited`** on `brief_task` → skip it; the projection carries the voice. Don't retry inside this request.
- **Error code `-32004`** (the plan does not include that tool), or a tool missing from the list → skip that step, write from what you have, and pass on `data.upgrade_url` when present.
- **No token / no connection** → write from step 1 and say the voice and facts came from what the user shared, not the brand's record.

## What just became possible

You can say "our order emails sound like a robot" and get back every email your store sends on its own, rewritten in your voice and ready to paste: each one saying what happened, what happens next, exactly when to worry and what to do then, with the platform's order fields working. Nothing gets invented. It runs the moment it's installed, no account needed.

## Try this now

1. **From nothing** — `We sell loose-leaf tea. Our order emails are the platform defaults. Orders ship in 2 working days.` → five emails in full, the shipping time and a late window in every one, and one question: when would you call it late?
2. **Fewer "where is it" emails** — `We get ten "where is my order" emails a day. We ship in 3 to 5 days by post.` → tracking first, a numbered late line in each, and the delay email ready before anyone asks.
3. **A pasted template** — `Rewrite this shipping email but keep the fields: [pasted template]` → the same fields, new words around them, the changed lines listed.
4. **Connected: the emails from the brand's record** *(requires a Connected brand on Jinn)* — `Rewrite our order emails in our voice from our Jinn record. We ship in 48 hours.` → the recorded sign-off, colours and banned words, care lines from each recorded product, and a line on what the record did not know.

## Compounds with

- `lifecycle-email-program` — the marketing flows that follow these emails.
- `sms-program` — the marketing texts beside the order texts.
- `product-answers` — replies when someone writes back.
- `review-requests-and-replies` — the review ask after delivery.

---

*Grounding + three-state contract by Jinn. MIT.*
