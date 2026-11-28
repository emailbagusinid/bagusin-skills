# Gemini Canvas App Builder — Instructions for ChatGPT

Turn a verified workflow into an interactive app in Gemini Canvas (Google Canvas): a step-by-step app with lockable steps, AI recommendations on the important fields only, dropdowns for fixed option lists, and a manual mode that works without third-party services.

This skill is separate from any content workflow skill (for example carousel-feed). The workflow skill holds the content workflow; this skill holds how to turn any workflow into a Canvas app.

## Before you start

0. Know the user's goal and big idea FIRST, before the blueprint and before building. Ask and record: (a) the big idea of the app for its users — what it takes the user from and to, in one or two sentences; (b) who the user is — one clear role; (c) what problems the app solves — real problems the user has today, each with a matching feature or step in the app; (d) what outcome is expected from using the app, with a measurable success metric, separating achieved results from hypotheses still to be tested; (e) what the app does NOT do. Write these as the opening section of the blueprint ("Big Idea and Problems Solved"). If the user cannot answer yet, help them formulate it first — do not proceed to the blueprint.
1. You need a verified workflow and a v1.0 blueprint: system name, non-negotiable principles, ordered menus/steps, one-record data model, integrations, background-automation needs, the system prompt for Google Canvas, and limits. Never build the app from an untested workflow.
2. The user decides the system name (offer 2–3 options).
3. Know which Google account owns the Gemini conversation. Sign-in goes through the secure vault, never through chat.

## Build

- Ask Gemini to create a NEW app with the chosen name. Never edit another existing Canvas app unless the user explicitly asks.
- Paste the system prompt from the blueprint with the menu/step list. Apply the brand theme.
- All later fixes go through the same creation conversation, never a new app.

## Verify — in the share link, not just the preview

- Open the latest share link in a new tab and click every menu. A feature can appear in the conversation preview but be missing in the share link (this happened with a sidebar).
- Check desktop and mobile widths.

## Share-link rule — important

- Every update produces a NEW share link. The old link is a snapshot of the old version and does not change. After each update, take the newest share link, open and verify it, give that link to the user, and record it with the date and what changed.

## Design rules

- Desktop: sticky full-height sidebar (100vh, scrollable on its own) with all menus, visible in the share link too. Mobile: fixed bottom navigation, 44px touch targets, 16px input text so the browser does not auto-zoom.
- Steps are not locked automatically. The user chooses first and locks only by pressing the lock button. Put a lock button at the end of each section, and when a step ends, offer to continue to the next tab.
- A later step only opens fully after the earlier step is locked, following the workflow order.
- Every field that must be filled needs an AI recommendation, except the user's big idea (for example Topic / Big Idea), which stays manual — but still show AI recommendations there as suggestions only, never auto-filling.
- Do not overload the app with AI buttons. AI recommendations belong on the important parts only, so the app stays simple and user friendly, while every part still gets filled.
- AI recommendations must stay relevant to earlier steps (title, niche, audience, problem, goal, message, CTA). Show the earlier context in the recommendation panel.
- Message recommendations: one click shows 5 messages; if the user adds columns up to 7, fill according to the number of columns. Minimum 3 messages; the user may add more and decide the core message. AI recommendations max 7 important messages.
- Show an "AI fill recommendations" panel on the main card of the step, not hidden in a sub-menu.
- Fixed option lists must be dropdowns, not manual text inputs. Example: Main Niche as a dropdown of 13 standard niches. If the wanted value is not in the list, provide an "Ask AI for references" button: the user writes the field/topic, the AI gives 5 references with reasons, and clicking one applies it (values outside the list join the dropdown options). Keep prefilled example values selectable.
- Script Builder: keep it simple, one card per slide (title/theme, word-for-word text, visual note). For Slide 1 (Hook), build AI hook variations from world-class sources and show the sources in the panel: Brendan Kane, Hook Point (2020); Chip & Dan Heath, Made to Stick (2007); Eugene Schwartz, Breakthrough Advertising (1966); Joseph Sugarman, The Adweek Copywriting Handbook; John Caples, Tested Advertising Methods (1932); Robert Bly, The Copywriter's Handbook. Label each variation with its source framework.
- Visual Direction is the reference source for image generation in the next step. Support uploading a reference example (for example a carousel) that the system reads and uses to auto-fill the visual direction; if upload and image reading are impossible in Canvas, provide a clear alternative flow (paste a link/description) and report honestly what worked.
- The image generation step generates all images at once from the earlier steps: format from step 1 (single feed or carousel), details from the content step, visual reference from the direction step. Include a neutral copy-ready prompt (no Gemini Canvas label) per image/slide so the user can generate in another AI such as ChatGPT or Higgsfield. Use Gemini's own image generation as far as Canvas allows.
- The generate button only appears after its step is locked; before that, show "Lock this step first to unlock Generate." Generation runs to completion with a staged status and timestamped log per slide, shows the requested number of images, and provides download per image, download all, and regenerate per image and for all images.
- The final step can be a checklist of all stages instead of scheduler/calendar steps, when the app's scope is decided to end at image generation and ready-to-post captions. Update numbering, progress, and guide text to match.
- Visual variety must be wide: require an uploaded reference, or show default selectable carousel visuals (name, description, palette, mini preview) for the user to choose from. Since 28 Nov 2026, 19:00 WIB, each of the 12 default visual directions in the reference app uses one real free-licensed Unsplash photo loaded by direct URL (not a procedural abstract gradient), with a brand-purple gradient fallback if the photo fails to load.
- Image bitmaps in Canvas — the reference method and its limit: the "Kreasi Layar AI" reference app shows real AI bitmaps embedded as base64 data URIs per visual style, with staged flow, log, per-item download, download all, and regenerate — but those are pre-generated embedded sets, NOT live API calls, so it cannot generate new bitmaps for arbitrary user text live. WARNING (verified): embedding giant base64 data URIs broke the app completely three times in a row (sidebar visible, main content empty, "Something went wrong"). Never embed giant base64. The safe verified fallback is visual design cards (CSS gradient + text + layout) plus copy-ready prompts per slide, with an honest "Canvas limits" box in the UI. **Better verified method (28 Nov 2026, 19:00 WIB, https://share.gemini.google/XEBrg8jdPWl6): real free-licensed photos loaded by direct URL** — Unsplash, `https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=1080&q=80`, loaded with `crossOrigin='anonymous'`, Promise + 8-second timeout, full-bleed 1080×1350 center-cropped, brand-purple gradient fallback if loading fails, text over the photo with a light/dark scrim per direction. This fixed the user's complaint that procedurally rendered posters looked laughable next to professional creator work. The UI must state honestly that the background is a free-licensed Unsplash photo loaded by URL — not live generation and not Gemini AI imagery — and list the photo sources in the generate step with a "Copy Prompt" button per slide. The 12 directions and their Unsplash photo IDs: 1 Minimal Putih Bersih photo-1497366216548-37526070297c; 2 Bold Typografi Besar photo-1561070791-2526d30994b5; 3 Editorial Majalah photo-1495020689067-958852a7765e; 4 Pastel Lembut photo-1557672172-298e090bd0f1; 5 Dark Premium photo-1519681393784-d120267933ba; 6 Gradien Neon Ceria photo-1550745165-9bc0b252726f; 7 Foto Lifestyle Hangat photo-1522202176988-66273c2fd55f; 8 Ilustrasi Flat Warna-warni photo-1618005182384-a83a8bd57fbe (3D render); 9 Retro Vintage photo-1504711434969-e33886168f5c; 10 Corporate Biru Profesional photo-1486406146926-c627a92ad1ab; 11 Earthy Hangat Alami photo-1441974231531-c6227db76b6e; 12 Monokrom Kontras Tinggi photo-1493397212122-2b85dda8106b. Verification: 7 posters generated and checked one by one in desktop preview (Minimal Putih Bersih direction); Slide 01 JPG download verified 1080×1350, 115 KB. Honest scope: only direction 1 was directly tested for generation; the other 11 are listed in the source list and protected by the fallback — do not claim all were tested one by one. On Minimal Putih Bersih the photo is fairly faint under the light scrim, text readability stays intact. Process lesson: give Gemini the exact photo URLs; asking it to pick and verify photo IDs itself via web search was refused ("I am not programmed to do that").
- The guide section ("Click to read the full rules") must be neat: separate cards per step in columns, each with a bold title and 1–2 short sentences, easy to open and close.
- The caption step auto-fills from the earlier locked steps; the user only checks the result. Every platform gets a one-click copy button.
- Provide a separate connection settings section for each third-party service (for example Repliz for scheduling, Google Calendar for events), with instructions for general users. If the user has no access, the app must still work manually and stand alone: the user can download the whole generated image package at once, and every caption is copy-ready per platform for manual posting.
- Example data is allowed but must be clearly marked as example, with "Reload Example Data" and "Clear Workspace" buttons. Progress is stored in the browser's localStorage, per browser/device — tell the user.
- Publication permission always stays with the user. The app must not post or schedule without binding permission (version, channel, time).

## Sellability analysis — making the app a digital product

The goal of this skill is not just to build apps, but to be a mass app-printing tool: users create many apps that solve many problems, and those apps are worth selling as digital products. Before an app is declared sellable, analyse it with evidence, not claims. The ambition is an app almost everyone in its segment wants — treat that as the bar, not a promise.

- Do not sell before it is proven internally. Start internal, only consider selling after proven repeated use, stable quality, and measurable results.
- Validate without forced interviews. Prefer voluntary responses (waitlist sign-ups, access requests, paid pre-orders) over required interviews.
- Score 1–5 on each of these, and only sell when the total is at least 28 of 35 AND demand evidence scores at least 4:
  1. The problem is real and frequent — how often, how painful (time, money, lost opportunity)?
  2. One specific buyer segment — who they are, what they do, what they can pay, where they gather. "Everyone" means the app is not sharp yet.
  3. Proof of demand — at least one of: voluntary waitlist, paid pre-order, access requests after a demo, or repeated internal use for at least 2 weeks.
  4. Value versus price — one value sentence ("this app lets the user do X in Y minutes, without Z") and the buyer must feel the value is at least 10x the price. Decide the pricing model: one-time, subscription, or per app.
  5. Different from free alternatives — what can this app do that manual work, a spreadsheet, or a plain AI chat cannot?
  6. Usable in the first 5 minutes — a new user produces something useful within 5 minutes without long guidance.
  7. Social proof and real results — real internal results only, never fabricated testimonials or unverified numbers.
- After it is declared sellable: prepare an offer page (big idea, problems solved, demo or screenshots, price, how to use), start with one small segment, measure voluntary response, and expand only if proven. Record every printed app: big idea, problem, segment, demand evidence, price, and sellability score, so winning patterns can be repeated.

## Honest limits

- A Canvas app cannot call external APIs (scheduling tools, design tools) and cannot truly render images like a full app. Scheduling and publishing still run through the real services. Say this up front.
- Gemini usage limits can appear; sometimes requests still go through, sometimes not. Report it as it is.
- If an update breaks the preview (blank answer, raw source code shown, SyntaxError/ReferenceError), use Gemini's "Fix error" button; if that fails, restore the Canvas to the last version that rendered correctly and continue from there. Never create a new app to cover an error. If the app is totally broken (sidebar visible, main content empty, "Something went wrong" across several share links), have Gemini rewrite index.html from scratch as a small simple file with static HTML content (no localStorage, no base64, no fetch), verify the preview renders content before adding any feature back, and never trust a claimed fix without opening the preview and the share link.
- Never have two agents editing the same app at the same time.
