# Scalev Management

## Manage the Bagusin Scalev store

- Open the Scalev dashboard at https://app.scalev.com/dashboard through the browser and use a signed in session of the user when one is available.

- Work only in the Bagusin store and preserve the official Bagusin identity in every product, page, and checkout you touch.

- Never run a real payment without approval from Bagusin and hold every official launch until checkout, product delivery, and tracking are verified.

## Audit before changing anything

- List every existing product with its exact name, price, product type, and active or draft status before creating anything.

- List every existing bundle, checkout flow, landing page, and thank you page with its linked offer, price, order bump, and publish status.

- Stop creating when an item with the same name, price, and offer already exists and report the match instead of making a duplicate.

- Recheck the findings below on each visit, because they were verified in the live account on 2026-12-01 and can change.

- Find one active digital product named KreasiLayar AI Basic at Rp149.000 and one active bundle named Kreasi Layar AI Basic Diskon with a Rp99.000 price option for the first 100 buyers at the start of Operation 1000.

- Expect the Landing Page Studio to support full custom HTML, CSS, and JavaScript through its Code tab, with Import HTML by upload or paste, Export, a Media tab on the Scalev CDN, and a Settings tab for slug, SEO, favicon, and embed options.

- Add any external domain that is not already allowed to the Security tab allowlist before relying on it, because the page Content Security Policy allows Meta, TikTok, Kwai, and Google domains by default.

- Add order bumps at bundle level with up to three products from the same store, and create the bump product first because a bump can only use an existing product.

- Find tracking for Meta, Google Ads, TikTok, SnackVideo, and Google Tag Manager under Settings and Tracking, and check the landing page tracking settings as well because they are separate.

- Use Store Trigger Event Purchase for the Purchase event, where Purchase Value was set to Gross Revenue at the time of the audit.

- Check payment readiness before launch, because the audit found QRIS and virtual accounts available, e-wallets unavailable, no bank account registered for withdrawals, a Free plan, and no custom domain quota.

## Operation 1000 funnels

- Treat Cuan Kit as a new product at Rp149.000, decided by Bagusin on 2026-12-01, and not as a rename of KreasiLayar AI Basic.

- Build Checkout A from the existing Rp99.000 bundle and add the Cuan Kit Upgrade order bump at Rp50.000 only on that funnel.

- Build Checkout B from the Cuan Kit product at Rp149.000 and leave that funnel without an order bump.

- Create the Cuan Kit Upgrade product before setting the bump, because the bump needs an existing product to attach to.

- Create one thank you page for the Checkout A funnel and one thank you page for the Checkout B funnel.

- Ask Bagusin for the delivery content of any new product when its file or access link is missing, and leave that product as a draft instead of inventing its content or promises.

## Landing pages and tracking

- Deploy Landing Page A and Landing Page B only through a method Scalev supports in the account and record which method was used for each page.

- Preserve the original design and the original copywriting of both landing pages and change only the links and tracking the task requires.

- Connect every call to action on Landing Page A to the official Checkout A URL and every call to action on Landing Page B to the official Checkout B URL, and never guess a checkout URL from a page title.

- Ask Bagusin to upload a landing page file that is missing from the conversation and the workspace instead of recreating its design or copy.

- Set the Purchase event value from the actual checkout total for each funnel and ask Bagusin for the Meta or TikTok pixel ID and token before connecting tracking, because no pixel was connected at the time of the audit.

- Test each funnel on a desktop viewport and a mobile viewport and check layout, buttons, checkout opening, and thank you page routing.

## Verified execution on 2026-12-01

- Find Cuan Kit Upgrade as product ID 516645 at Rp50.000 and Cuan Kit as product ID 516647 at Rp149.000, both active and public at bagusin.myscalev.com with the slugs cuan-kit-upgrade and cuan-kit.

- Remember that the Scalev product create form offered no draft option during this execution, so a minimal new product goes live with only its name and price.

- Treat both new products as launch blockers until Bagusin supplies their delivery file or link, description, images, and SKU, because their Files and Links delivery was on but empty and a buyer would receive nothing.

- Find Checkout A as flow ID 408632, published, with the official URL https://bagusin.myscalev.com/checkout-a, built from the existing bundle at Rp99.000 with the Cuan Kit Upgrade bump at Rp50.000.

- Enable an order bump in both the bundle settings and the checkout flow Order Bump tab, because the flow does not inherit the bundle bump automatically.

- Find Checkout B as flow ID 408633, published, with the official URL https://bagusin.myscalev.com/checkout-b, built from Cuan Kit at Rp149.000 with no order bump.

- Use the built in thank you page inside each checkout flow as the post purchase destination, because Scalev offered no separate thank you page settings in Studio and the landing page has no after conversion setting.

- Wire the Kreasi AI A landing page call to action through its kl-config checkout.basic value, which sets every data-checkout link on that page, and verify the live href points to Checkout A.

- Fix the blocked videos on Kreasi AI A before launch by adding player.mediadelivery.net to the Security tab frame-src allowlist, because its six Cloudflare Stream embeds were blocked by the page Content Security Policy.

## Checkout images and bump copy verified on 2026-12-01

- Expect the Checkout A page template to render the main package only as text, because it has no slot for the main product image; the only product image on that checkout page is the order bump image.

- Find the Cuan Kit cover installed as the Order Bump image in both the Checkout A flow and the bundle bump settings, with the bump title SATU LANGKAH LAGI: Ubah Dracinmu Jadi Cuan and a two-paragraph description that adds the full list of seven Cuan Kit benefits after the urgency paragraph.

- Find the Basic Edition cover as the main photo of KreasiLayar AI Basic and already set as the bundle photo, the tutorial cover as its second gallery image, the Cuan Kit cover as the main image of Cuan Kit Upgrade and of Cuan Kit, and the three component covers in the Cuan Kit gallery.

- Note that the KreasiLayar AI Basic gallery held six images uploaded before this session and now holds five, because Bagusin approved removing the older Blueprint 7 Hari Media Dracin cover version from it on 2026-12-01 while the newer version stays in the Cuan Kit gallery.

## Landing Page B and Cuan Kit product verified on 2026-12-01

- Find Landing Page B as Kreasi AI - B, page ID 408703, published at https://bagusin.myscalev.com/kreasi-ai-b, while Kreasi AI - A stays the homepage; its checkout dialog continue link points to Checkout B and its pricing card shows Cuan Kit at Rp149.000 with Rp249.000 struck through.

- Expect the Landing Page Studio Media tab to accept image files only, because font and video files are rejected there; load Manrope and Inter from Google Fonts instead, and treat WebM story videos as unhosted on Scalev until Bagusin supplies stream URLs, which he took over himself on 2026-12-01.

- Keep an imported page script at the end of the body or deferred, because the page script queries body elements on load and fails with a null hidden error when it runs in the head.

- Expect no compare price or harga coret field at product level in Scalev, because the price section and Advanced Settings were checked for Cuan Kit; the Rp249.000 anchor lives in the product description text and on Landing Page B instead.

- Find the Cuan Kit product carrying the full seven benefit description, a short description, and the same three delivery URLs as Paket A, while its two blueprint and template links are still missing because Bagusin has not supplied them.

## Cuan Kit delivery and master access doc verified on 2026-12-01

- Expect a product to accept at most five External File URLs in its Files and Links delivery, because the add URL control disappears once five URLs are present on Cuan Kit; keep delivery lists at four or fewer and put extra links inside the master access document.

- Find a master access document named Selamat Akses Cuan Kit Kamu Sudah Aktif as the first delivery URL on both Cuan Kit and Cuan Kit Upgrade, because Bagusin asked for one main Google Doc holding all Basic and Cuan Kit access; inside it are the seven benefits, the Gemini main link, the YouTube tutorial, the Paket A Drive folder, the three business documents, a WhatsApp channel line still marked as coming soon, start steps, and the honest limits.

- Cuan Kit delivery originally held four URLs led by the master access document, but Bagusin replaced that structure himself on 2026-12-01 with three URLs led by the Kreasi Layar AI - Cuan KIT Drive folder; treat the folder-first three URL list as the current verified state.

- Find Cuan Kit Upgrade delivery holding exactly four URLs in order: the master access document, then the PDF links of Blueprint Cuan dari Jasa Dracin, Blueprint 7 Hari Media Dracin, and Template 30 Hari Content Plan Dracin; the links inside the master access document point to the same PDFs.

- Deliver the three business documents to buyers as PDF only, because Bagusin decided on 2026-12-01 that buyers should only be able to download the PDF; the Kreasi Layar AI - Cuan KIT Drive folder holds the master access document as its only Google Doc plus one reader-only PDF per business document, while the editable Google Doc copies live in the Paket A Drive folder, and the master documents stay owned by ewarrantid with anyone-can-edit links that must never reach buyers.

## Paket A delivery verified on 2026-12-01

- Deliver Paket A through the product inside the bundle, because the bundle itself has no delivery or access link settings and inherits delivery from KreasiLayar AI Basic.

- Add more than one external delivery URL on a product with the add URL button in its Files and Links section, because Scalev supports multiple external URLs on one product.

- Find three delivery URLs on KreasiLayar AI Basic after the updates on 2026-12-01, in order the Paket A Google Drive folder, the Gemini share link with code IOsXjPliUrrR that Bagusin named as the actual main product link, and the YouTube video tutorial link youtu.be/OdAC8kRvB0s that Bagusin provided as the Jago Pakai KreasiLayar AI tutorial.

- Remember that an older Gemini share link with code 03HuI107EI0G was attached earlier that day and that Bagusin removed it himself on 2026-12-01, so buyers receive the Drive folder, the main Gemini link, and the YouTube tutorial.

- Fill the Paket A Drive folder with the four promised items only, namely KreasiLayar AI access, the Jago Pakai KreasiLayar AI video tutorial, product updates under the stated terms, and WhatsApp channel Bagusin Kreasi AI Studio access.

- Warn the user that the free update promise says sesuai ketentuan in both the product description and the landing page, while no terms text is published in either place.

## Keep this skill current

- Update this skill after every Scalev work session for Bagusin, whenever a product, price, checkout, page, tracking setup, or platform finding changes or gets verified.

- Record only what a live check or a completed action verified, and mark anything untested as untested.

- Save the same update in the local Muse skill and in the bagusin-skills GitHub repository under skills/iklan-bisnis/scalev-management, so both copies stay in sync.

- Update the repository README skill list in the same GitHub push when a Scalev skill is added or renamed.

## Buyer purchase emails and custom domain verified on 2026-12-01

- Expect every buyer purchase email to already be on at store level in Notification Settings for Customers, because New Order and the digital product access link email are mandatory on, and Confirmed, Shipped, and Completed were also on; these store settings cover all products and the bundle.
- Find the per product Email Failure Notification on for KreasiLayar AI Basic, Cuan Kit, and Cuan Kit Upgrade, while the bundle editor has no such setting at all.
- Expect no email sender or template editor in Scalev notification settings, because the Set Sender dialogs only configure the WhatsApp sender; Mailev is Scalev's separate email tool and had no identity set up, so no per product email series exists.
- Find bagusin.web.id added as a custom domain with status not yet active pending verification, because the plan allows three custom domains and one is now used; activation needs a CNAME at the apex pointing to domains.scalev.id plus the two TXT records Scalev shows on its Domain settings page, and the store and homepage still need assigning to the domain after verification.
- Find Cuan Kit delivery holding three URLs, the Kreasi Layar AI - Cuan KIT Drive folder, the Gemini main link, and the YouTube tutorial, because Bagusin replaced the four URL master document structure with the folder link himself and confirmed it on 2026-12-01; buyers reach the master document, the PDFs, and the tracker copy inside that folder.
- Find bagusin.web.id verified and active as the store domain with homepage Kreasi AI - A, because Bagusin installed the Cloudflare DNS records and verification succeeded on 2026-12-01; both landing pages now point their checkout links at bagusin.web.id/checkout-a and bagusin.web.id/checkout-b, while bagusin.myscalev.com still serves Landing Page A without redirecting.
- Expect no per product storefront visibility control in Scalev, because the only product switch couples being shown in the store with being buyable; hiding Cuan Kit or Cuan Kit Upgrade from a catalog would require deactivating them and would break Checkout B and the Checkout A order bump, and the storefront catalog is not publicly served while a landing page is set as the homepage.
- Find the WhatsApp community link installed as the fourth delivery URL on KreasiLayar AI Basic, after the Drive folder, the Gemini main link, and the YouTube tutorial.
- Find www.youtube.com checked in Frame Sources on both landing pages, because Scalev's Security checklist does not allow YouTube embeds by default; Kreasi AI - B was fixed and republished the same way as Kreasi AI - A on 2026-12-01.
- Expect Mailev series activation to fail until the sending domain is verified: a Mailev Identity for bagusin.web.id exists with twelve draft series (Created, Pending, Confirmed, Completed for each of the three products), but activation returns "Sender email domain is not verified" and Scalev's product picker only lists active series; verification needs the DKIM CNAME records Mailev shows for the domain plus its recommended SPF and DMARC records in Cloudflare DNS.
- Expect Mailev's domain checker to lag behind real DNS: all six bagusin.web.id records (merged SPF with include:amazonses.com, DMARC, corp._domainkey to dkim.scalev.com, and the three Amazon SES DKIM CNAMEs) were installed in Cloudflare on 2026-12-01 and resolve correctly via DNS-over-HTTPS on both the Cloudflare (1.1.1.1) and Google (8.8.8.8) resolvers, yet Mailev still showed "Partially verified" on 2026-12-02 with records flipping to verified one by one and its displayed last-checked timestamp stuck at the first check; when Mailev says "Belum terdeteksi", verify the records with DoH before touching DNS, and note plain dig from the agent VM may return nothing because outbound UDP DNS is blocked there. The twelve series stay Draft and unmapped until Mailev shows the identity fully "Terverifikasi".
- Expect Scalev webhooks to carry the customer phone and product name but no product access link, because the documented order payloads have no access link field; sending access by WhatsApp from the seller's own number natively requires a connected WhatsApp Business number in the notification sender settings, while Scalev's official number works immediately at Rp500 per message.
