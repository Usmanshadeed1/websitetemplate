# Demo-Site Generator for No-Website GBP Leads

Status: **Live on Vercel, code on GitHub.** The tool works end to end: upload a CSV at `/admin`, get back a CSV with a `preview_link` column, links open real pages at `/site/[slug]`. Lead data lives in a real Postgres database (Neon), shared between your local machine and the live site — a lead imported either place shows up in both.

## ⚠️ Current limitation: managing images on the live site
**Image uploads/removals only work when running locally right now** (`localhost:3000/images`). On the live Vercel site, clicking "Add images" or "Remove" in the Image Manager will not actually save/delete anything — Vercel's servers don't allow writing to disk the way your own PC does.

**Until this is fixed (Blob storage — in progress):**
1. Manage images locally: run `start.bat`, go to `localhost:3000/images`, upload/remove there
2. Commit and push to GitHub (`git add`, `git commit`, `git push`)
3. Vercel auto-redeploys, and the images you changed locally now appear live

This is exactly how construction's current photos got onto the live site. Once Blob storage is wired up, you'll be able to manage images directly on the live site too, no git steps needed.

## Known gaps / what's next
- **Image management on the live site** — see the limitation above. Blob storage setup is in progress (Postgres for lead data is already done).
- **All 7 categories now have their own bespoke template** (each in its own file under `components/templates/`): construction, home-services, retail, food-hospitality, professional-services, beauty-wellness, and generic (the catch-all fallback). The old shared placeholder template has been fully retired.
- Forms on preview pages (booking/consultation/reservation/newsletter/contact — wording varies per category) are **visual only**, not wired to send anywhere — there's no backend in this build to receive them.
- The "claim this site" banner was built in Phase 3 and later **removed entirely** at your request — preview pages end at the footer, nothing else.
- Photos: Construction has your own uploaded photos; the other 6 categories currently have none uploaded, so they render the clean abstract gradient/pattern fallback until you add some. Auto-sourcing random stock photos was tried once and abandoned — quality was too unreliable (irrelevant/watermarked/cartoon results), so this tool no longer does that.
- The admin CSV-import flow (`/admin`) lets you review and override each lead's auto-detected template category before downloading.
- Lead data: Postgres (Neon), connected via `POSTGRES_URL`. Table created once via `npm run init-db`. Same database for local dev and the live site.

## What this is
A simple local tool: you upload a CSV of Google Business Profile leads (leads with no website), it generates a nice sample-website preview page + a shareable link for each one, and gives you back the same CSV with a new `preview_link` column added. Sending emails/texts is handled by your other tool — not built here.

## Decisions already agreed
- **No external database company** (no Supabase, no signups). Local dev = a plain JSON file as the data store. If/when this is later deployed to Vercel, it swaps to Vercel's own built-in storage (same Vercel account, one setting) — never a separate third-party service.
- **No AI/LLM calls in v1.** Pre-written, professional mail-merge-style copy (blanks like `[business name]`, `[category]`, `[rating]` filled from your CSV) — instant, free, no token limits, works the same at 10 or 5,000 leads. AI-written copy can be added later as an optional extra pass, not required for v1.
- **6–7 pre-built template "skins"**, auto-picked by business category (Construction/Contractors, Home Services, Retail/Sales, Food & Hospitality, Professional Services, Beauty/Wellness, Generic fallback) — one shared responsive layout underneath, different look per category.
- **Stock images per category** used automatically when a lead has no real photos; if you later add real photos to your scraper's CSV, those are used instead automatically — no rebuild needed.
- Fields you're separately adding to your own scraper tool: `photos`, `category`, `description`. The template supports them if present, skips gracefully if not. (Prompt for your other tool was given separately in chat.)
- **Phone-first CTA banner** on every preview page ("Call/Text to Claim This Site") — this lead segment has no email data.
- Built and tested entirely on your computer first (`npm run dev` + a one-click start file); deploying it publicly (Vercel) happens later, only when you say so — not part of this build.

## Tech stack
- Next.js (TypeScript + Tailwind CSS) — modern, fast, mobile-responsive by default
- A single local JSON file as the data store, behind one small module — easy to swap later, nothing else in the app touches storage directly
- CSV read/write handled in-app (no external service)
- Short unique link (slug) generated per business

## Roles referenced per phase
- **Backend/Full-stack Developer** — data pipeline, storage, routing, link generation
- **UI/UX + Frontend Developer** — design system, the template skins, responsiveness, visual polish

## Phases — one at a time, each waits for your go-ahead

### Phase 0 — Project scaffold & one-click start (Backend)
Set up the Next.js project structure, the local JSON storage module, and a double-click `start.bat` that launches the dev server and opens the browser.
**Check when done:** dev server starts with no errors, blank page loads in browser.

### Phase 1 — CSV import pipeline (Backend)
Parse an uploaded CSV, keep only no-website rows, avoid duplicates, generate a link per business, save each business's data.
**Check when done:** run your real `kitchen_cabinet_leads.csv` through it, confirm row counts and saved data look right.

### Phase 2 — Design system + the 6–7 template skins (UI/UX + Frontend)
Build one clean shared page layout (hero, trust/rating, about, gallery, contact) and the 6–7 category-based visual skins on top of it, plus the placeholder-text system and stock-image fallback.
**Check when done:** see one example of each skin rendered, at mobile/tablet/desktop sizes.

### Phase 3 — Public preview pages + CTA banner (Frontend/Backend)
Wire up the actual `/site/[link]` pages so they render the right business in the right skin, plus the phone-first "Claim this site" banner.
**Check when done:** open several real generated links, confirm correct info and working call/text button.

### Phase 4 — Admin page + full test run (Frontend/Backend)
Build the simple upload page (drag CSV in, click generate, download result CSV), wired to everything built in Phases 1–3.
**Check when done:** full run with your real CSV, download the result, confirm links work, confirm it didn't take long.

### Phase 5 — Deploy (later, not part of this build)
Only when you're ready after testing locally: switch storage to Vercel's built-in storage and deploy for public links.

## Real CSV received — confirmed shape (added 2026-08-12)
File: `no_website_20260812_150524.csv`. Columns: `keyword, location, title, address, phone, website, rating, reviews, place_id, data_id, needs_scraping, category, description`.

- `category` **is populated** with real Google-assigned categories (e.g. "Contractor," "General contractor," "Kitchen remodeler," "Custom home builder," "Remodeler") — these are free-text and varied, so Phase 1 needs a lookup table mapping many possible strings to one of the 7 skin buckets, falling back to the Generic skin for anything unrecognized.
- `description` column exists but is **blank on every row** for now — no impact, the plan never depended on real description text; pre-written mail-merge copy is used regardless.
- **No `photos` column at all** — no impact, category-matched stock images are the fallback for 100% of leads for now. If photos are added to the scraper later, real ones are used automatically with no rebuild.

No structural changes to the plan were needed — this file confirms the design decisions already made.

## Waiting on
Nothing — approved. Starting Phase 0.
