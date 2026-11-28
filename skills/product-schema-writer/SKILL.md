---
name: product-schema-writer
description: "Write finished, paste-ready structured data code (JSON-LD) for a brand's product pages and its home or brand page: one product, a product sold in flavours, sizes or colours, a whole range, review stars, shipping and returns, and the brand's name, logo and tagline. Also fixes code that already exists. Use when a site needs the structured data for its product and brand pages. Sharpest when connected to Jinn's Brand DNA over MCP."
---

# Product Schema Writer

Deliverable: **finished JSON-LD a developer or site owner can paste today**, one `<script type="application/ld+json">` block per page, as full and specific as the brand's facts allow. The ask sets the shape. A detailed brief is followed exactly: its pages, its values, its limits (such as "only what Google accepts"). A one-line ask gets every page it names, with the choices said in one line after the code.

Works in full with no Jinn connection: write from what the customer pastes or describes, and use all of it. Connected, the brand's own record supplies the products, prices, packs, ingredients, stock, shipping, logo and tagline, so the code arrives nearly complete.

Connect a brand at [jinn.works/products/agents](https://jinn.works/products/agents) — once it's Connected, its live Brand DNA feeds this skill (and every skill in this catalog) automatically.

Not this skill: the words on a product page or listing (`product-listing-writer`), product FAQ answers (`product-answers`), reshaping a page so AI assistants can quote it (`aeo-formatter`), the llms.txt file (`llms-txt-generator`).

## 1. Pull the whole record first

Connected, call each of these that is listed, before writing a line:

- `get_token_context` for the brand slug.
- `get_brand_dna_public`: brand name, official name, what the brand makes, mission.
- `get_brand_products`: every product, with its name, page link, pack, one-off and subscription price, ingredients, figures such as fibre or sugar, stock and shipping notes, return terms, disclaimers and claims to soften.
- `get_brand_guidelines`: the logo link, the brand's tagline, how names are written.
- `search_assets` for a logo or product photo.

A failed or missing call is skipped and the code still ships. With no connection, the customer's message is the record.

## 2. Write it the way an expert holding that record would

Use everything in the record that bears on the page asked about. Never trim a useful fact to keep the code short.

- **Product page:** `name`, a `description` in the brand's own plain words, `brand`, `url`, `sku` or `gtin` when given, and an `Offer` with `price`, `priceCurrency`, `availability`, `url`, `shippingDetails` and `hasMerchantReturnPolicy`. Stock comes from the customer or the product record's stock statement. Shipping is worked out for this one item from the brand's terms (a flat rate below a free-shipping threshold applies when the item costs less). The product's own facts (pack size, fibre, sugar, key ingredients, certifications) go in as properties, such as `additionalProperty`, each one schema.org defines for that type.
- **Brand or home page:** `Organization` with `name`, `legalName`, `url`, `logo`, a full `description` and `slogan` (the brand's own tagline), plus `sameAs` profile links only when given or read on the brand's site; `WebSite` with `name` and `url`, linked by `@id`. No `Product` and no stars on this page.
- **Flavours, sizes or colours on one page:** one `ProductGroup` with `url` and `productGroupID` only when the record or customer gives one, and each option a full `Product` with its own name, `sku`, `url` when given, and offer.
- **Fix my code:** the corrected full block, then one line per change saying what broke.

## 3. What an expert never misses

1. **One block per page.** A range or "our product pages" gets every product's block written out in full, each headed by its page. Never one giant graph to cut apart, never one sample plus a table.
2. **Valid as pasted.** Every link a full `https://` link that really exists. Never a signed or expiring link (product pictures from the record expire within the hour), never example.com, a guessed domain, a made-up ID or placeholder text inside a field. Product names written one consistent way, store suffixes such as "| Brand" removed. Straight quotes, no comments, no trailing commas.
3. **True to the page.** Price, stock, ratings and reviews only as a shopper sees them there; no stars without real reviews. Descriptions keep to what the product is: soften or drop any claim the record flags, and no health or disease claim. The customer's values win over the record's.

**Never invent:** a fact not in the record or the customer's message is left out of the code and put on the confirm list, never a placeholder inside the work.

## 4. Hand it over

The code first, no questions before it. Then one line on where to paste it for their platform (Shopify themes and WordPress SEO apps often print their own Product block: keep one per product) and how to test: https://search.google.com/test/rich-results, then https://validator.schema.org. Never say it passed unless it was run. When the ask wants test steps, give them numbered, at most five.

Then **Confirm before you use this:** at most five lines. Each value left out and why it matters (the photo link Google needs, a SKU, stock where nobody said), any conflict between the customer's and the record's values and which one the code uses, and any choice you made. Nothing else: no scores, no process notes.

---

*Grounding + three-state contract by Jinn. MIT.*

## What just became possible

You can name a page and get back the structured data code for it, finished: every field a working block needs, the product's real name, price, size and stock, options and reviews handled the way Google reads them, and nothing made up. What only you can confirm is marked in plain words, and you know where to paste it and how to test it. It runs the moment it's installed, no account needed.

## Try this now

1. **One product page** — `Give me the structured data code for our Hollow Pine cedar candle page: $28, 8 oz, in stock. We're on Shopify.` → a product block and breadcrumb with the price and size exactly as given, a note on Shopify's own block, and a short fill-in list.
2. **A product with options** — `Our hot sauce page sells three heat levels at $9 each, and Extra Hot is sold out. Write the markup.` → a product group with three variants, each with its own stock state, and no flavour forced into a colour field.
3. **The brand's home page** — `Write the home page markup for Tidewell Bookkeeping at tidewellbooks.com so Google shows our name and logo.` → an organization block and a site name block, with only the logo link to fill in.
4. **Connected: product and brand pages from the record** *(requires a Connected brand on Jinn)* — `Write the structured data for our best-selling product page and our about page from our Jinn record.` → two blocks with names, links, sizes and prices from the product's own record, and a line on what the record did not know.

## Compounds with

- `product-truth-sheet` — settle each product's confirmed facts first; this skill turns them into code.
- `product-listing-writer` — write the page copy the code's description should match.
- `agent-readiness-checker` — check after publishing that the pages that matter carry structured data.
