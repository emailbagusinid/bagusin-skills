# Google AI Studio App Builder — Instructions for ChatGPT

Turn a verified workflow into an interactive app in Google AI Studio (https://aistudio.google.com/apps, **Build mode**): a step-by-step app with lockable steps, AI recommendations on the important fields only, dropdowns for fixed option lists, **live image generation through Nano Banana**, and a manual mode that works without third-party services.

This skill is separate from any content workflow skill (for example carousel-feed). The workflow skill holds the content workflow; this skill holds how to turn any workflow into an AI Studio app.

## Why Google AI Studio, not Gemini Canvas

Decision, 28 November 2026: **stop building apps in Gemini Canvas; build them in Google AI Studio.**

- Gemini Canvas is only a static HTML preview with no API access. It cannot generate images live inside the app. The only way to show bitmaps in Canvas is to embed pre-generated images as base64 data URIs — and embedding giant base64 broke the app completely three times (sidebar visible, main content empty, "Something went wrong").
- Google AI Studio Build mode creates a real app that uses a Gemini API key and can call the Nano Banana image model live. Images are generated on the spot, following the user's text — nothing needs to be embedded.
- The last Canvas version (10-point version) is kept as an archive only. Do not build new apps in Canvas when live image generation is needed.

## Before you start

0. Know the user's goal and big idea FIRST, before the blueprint and before building. Ask and record: (a) the big idea of the app for its users — what it takes the user from and to, in one or two sentences; (b) who the user is — one clear role; (c) what problems the app solves — real problems the user has today, each with a matching feature or step in the app; (d) what outcome is expected from using the app, with a measurable success metric, separating achieved results from hypotheses still to be tested; (e) what the app does NOT do. Write these as the opening section of the blueprint ("Big Idea and Problems Solved"). If the user cannot answer yet, help them formulate it first — do not proceed to the blueprint.
1. You need a verified workflow and a v1.0 blueprint: system name, non-negotiable principles, ordered menus/steps, one-record data model, integrations, background-automation needs, the system prompt for AI Studio, and limits. Never build the app from an untested workflow.
2. The user decides the system name (offer 2–3 options).
3. Know which Google account owns the app in AI Studio. Sign-in goes through the secure vault, never through chat.
4. Gemini API key: the app calls Gemini models through an API key, created in AI Studio with one click ("Get API key"). Never ask for the key in chat, never store it in plain files, and never hard-code it into shared app code. For production use, follow Google's guidance and use ephemeral tokens instead of embedding an API key in the app.

## Build

- Open https://aistudio.google.com/apps with the owner's account. Check the existing app list first — do not overwrite another app.
- Create a NEW app in Build mode with the chosen name. Describe the app in plain language; AI Studio writes the code and shows a clickable preview.
- Paste the system prompt from the blueprint with the menu/step list. Apply the brand theme.
- Make sure the app uses the Gemini API key for two things: (a) text recommendations on the important steps, (b) live image generation through Nano Banana in the generate step.
- All later fixes go through the same app, never a new app.

## Verify — in the preview AND the share link

- Test in the AI Studio preview: click every menu, lock each step, run live image generation and confirm real bitmap images appear following the user's text.
- Then open the app's share link in a new tab and repeat the same checks. A feature can appear in the preview but be missing in the share link.
- Check desktop and mobile widths.
- "Perfect image generation" criteria that must pass before the app is declared done: real bitmap images (not CSS gradient cards + text), following the slide content and the chosen visual direction, readable text, 1080×1350 export (4:5), per-image and download-all working, regenerate producing a genuinely different variant.

## Share-link rule — important

- After each update, take the newest share link, open and verify it, give that link to the user, and record it with the date and what changed. Never give an old link after an update.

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
- Visual Direction is the reference source for image generation in the next step. Support uploading a reference example (for example a carousel) that the system reads and uses to auto-fill the visual direction; AI Studio supports image upload as reference — use it, and if one reference cannot be read, provide a clear alternative flow (paste a link/description) and report honestly what worked.
- The image generation step generates all images at once from the earlier steps: format from step 1 (single feed or carousel), details from the content step, visual reference from the direction step.
- **Live image generation through Nano Banana.** The app calls the Gemini image model (Nano Banana) through the Gemini API key, inside the app, when the user presses Generate. The output is real bitmaps following the slide text and the chosen visual direction — not pre-embedded images, not gradient cards, not abstract backgrounds. Nano Banana can create images from text, edit them over several turns, and combine up to 14 reference images (for example product + background). Resolutions 1K, 2K, and 4K. Every image carries SynthID, Google's invisible watermark marking it as AI-made — tell the user. Build each slide's prompt automatically from the locked slide content + the chosen visual direction. Include a neutral copy-ready prompt (no AI Studio label) per image/slide so the user can generate in another AI such as ChatGPT or Higgsfield if needed.
- The generate button only appears after its step is locked; before that, show "Lock this step first to unlock Generate." Generation runs to completion with a staged status and timestamped log per slide, shows the requested number of images, and provides download per image, download all, and regenerate per image and for all images. Regenerate must produce a genuinely different variant.
- The final step can be a checklist of all stages instead of scheduler/calendar steps, when the app's scope is decided to end at image generation and ready-to-post captions. Update numbering, progress, and guide text to match.
- Visual variety must be wide: require an uploaded reference, or show default selectable carousel visuals (name, description, palette, mini preview) for the user to choose from.
- **Never embed images as giant base64 data URIs in the app code.** That was the Canvas approach and it broke the app completely three times. In AI Studio, images are generated live through the API — nothing needs to be embedded.
- The guide section ("Click to read the full rules") must be neat: separate cards per step in columns, each with a bold title and 1–2 short sentences, easy to open and close.
- The caption step auto-fills from the earlier locked steps; the user only checks the result. Every platform gets a one-click copy button.
- Provide a separate connection settings section for each third-party service (for example Repliz for scheduling, Google Calendar for events), with instructions for general users. If the user has no access, the app must still work manually and stand alone: the user can download the whole generated image package at once, and every caption is copy-ready per platform for manual posting.
- Example data is allowed but must be clearly marked as example, with "Reload Example Data" and "Clear Workspace" buttons. Tell the user progress is stored per browser/device.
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

- Do not build an app that needs live image generation in Gemini Canvas. Canvas cannot call APIs; images must be embedded as base64, and giant base64 embedding broke the app completely three times (28 November 2026). The decision of 28 November 2026 moved app building to Google AI Studio.
- The free tier of AI Studio has daily limits (requests per minute, tokens per minute, requests per day, resetting at midnight Pacific time) that differ per model; fast Flash models are more generous, Pro models much stricter. Prototyping inside AI Studio is free; API use is pay-as-you-go. If a limit blocks generation, report it as it is and offer waiting for the reset or using the copy-ready prompts in another AI — never claim an image was generated when it failed.
- Model prices can change (Google announced model price increases from 1 December 2026 and 1 January 2027); check the pricing page before planning usage that depends on a specific cost.
- Available models change over time (for example the Veo 3.1 preview was withdrawn in October 2026); check the model list before planning a feature that depends on one specific model.
- If an update breaks the preview (blank answer, raw source code shown, SyntaxError/ReferenceError), use AI Studio's fix option; if that fails, restore the app to the last version that rendered correctly and continue from there. Never create a new app to cover an error.
- An AI Studio app cannot post or schedule to Repliz, Canva, or similar services on its own without a real integration. Scheduling and publishing still run through the real services. Say this up front.
- Never have two agents editing the same app at the same time.
