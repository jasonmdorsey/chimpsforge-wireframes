# ChimpsForge website: plan and architecture

Starting document for the `chimpsforge-website` repo. It records what was agreed during the wireframe stage and the proposed approach for building and hosting the real site.

Status: proposal. Items marked **Open** still need a decision. Prices and plan limits quoted below came from public articles in December 2026 and must be checked before committing.

## 1. Background

ChimpsForge is a one-man hand-forged metalwork business in Cleckheaton, run by Andrew Green. He is replacing a site a developer built for him. An earlier site on Wix was hard for him to run, so ease of editing is the main requirement.

Andrew wants the design in the wireframes, plus an admin area where he can manage content himself. Traffic is low. Online payments are not wanted at this stage.

## 2. Wireframes (the design target)

Live, clickable, no JavaScript build needed to view them:

- Public site: https://jasonmdorsey.github.io/chimpsforge-wireframes/
- Admin: https://jasonmdorsey.github.io/chimpsforge-wireframes/admin.html
- Logo options: https://jasonmdorsey.github.io/chimpsforge-wireframes/logo-options.html

Source: https://github.com/jasonmdorsey/chimpsforge-wireframes

- `prototype/src` has the HTML, CSS and JS. `python prototype/build.py` builds three self-contained files into `docs/`.
- `prototype/brand` has the logo SVGs (mark and lockups, light and dark) and `favicon.svg`.
- Both wireframes have two themes (Bold: charcoal and orange; Soft: cream and brown). Bold is the default for the public site. Typography is identical in both and only colours differ.

### Brand

- Orange `#E0610F`, charcoal `#202428`. These were estimated from Andrew's screenshots, so check them against his current site.
- Font: Poppins (Regular 400, SemiBold 600, ExtraBold 800), SIL Open Font License. Embed it as woff2.
- Logo: "flame chimp", a one-colour chimp head with a flame tuft, plus the wordmark CHIMPS**FORGE**. It is a concept drawing and a designer could refine it.

## 3. Decisions already made with Andrew

- Editable prices on shop items, optional. Items with no price show "Enquire". Prices are display only.
- Reorderable shop items (within a collection) and reorderable, renamable, removable and addable steps in Signature project stories.
- A booking calendar for experiences. Andrew marks the days he is free and visitors pick from them. Bookings still arrive as enquiries first so he confirms each one.
- Shop collections can be created from the Add shop item form.
- No payments in the first version.

## 4. Requirements

Public site: Home, Commissions, Signature (project stories), Experiences, Shop (enquiry catalogue grouped by collection), About, Contact (enquiry form with optional attachment). Header with Facebook and Instagram icons. Responsive, with a phone layout.

Admin: sign in, dashboard, edit page sections, shop items and collections, Signature projects, experiences, photo library, enquiries inbox, settings. Everything is saved as a draft until Andrew presses Publish.

Admin principles (these are what make it easier than Wix):

- Pages are made of fixed, named sections. Andrew edits wording and photos and switches sections on or off. He cannot change layouts.
- Keep options few. Every new setting moves it closer to Wix.
- Show a plain count of unpublished changes and a clear Publish step.
- Descriptions on photos (for accessibility).

## 5. Proposed stack

React 19 and TypeScript, Node, Fastify, Postgres.

Suggested structure (one repo, one deployable app):

```
apps/api      Fastify: JSON API, serves the admin SPA and renders the public site
apps/admin    React + Vite single-page app, served at /admin
packages/site React components for the public pages (server-rendered)
packages/shared  zod schemas and types shared by all of the above
```

## 6. Architecture

### Public site

Server-rendered React (React 19 on Fastify) from the **published** content, with a response cache that is cleared when Andrew publishes. Publishing is instant and needs no rebuild. HTML responses should be cacheable by a CDN. Put the site behind a CDN such as Cloudflare if traffic or latency ever needs it. This is optional.

### Draft and publish

Each editable record keeps a `draft` and a `published` copy (JSONB or columns). Publish copies draft to published inside one transaction, stamps `published_at`, bumps a site version, and clears the cache. The number of unpublished changes is the number of records where the two copies differ. A published snapshot per publish would also give an undo, since the wireframe notes promise that Andrew can roll back.

### Photos

Upload through the API, resize with `sharp` into a few widths, store in S3-compatible object storage (Cloudflare R2 or Backblaze B2), and keep the description (alt text) and "used on" relationships in Postgres. The app server's disk is lost on deploy, so do not store photos there. Record where each photo is used so the admin can warn before deleting one that is in use.

### Authentication

Email and password, hashed with argon2, with a cookie session. Use a strict same-site cookie, an origin check on state-changing requests, and rate limiting on login. Two users to start with: an Owner (Andrew) and an Administrator (the developer). A reduced Editor role (content only, no settings or users) is a later option.

### Enquiries

The contact form sends the email first, then stores a copy so no enquiry is lost if the database has a problem. Protect it with a hidden honeypot field and Cloudflare Turnstile (free). Attachments go to object storage with a size and type limit. The admin inbox shows New, Read, Replied and Archived, and a reply button that opens an email.

Sending service: Resend or Postmark.

### Booking calendar (later phase)

Two tables: availability days (date, capacity) and bookings (date, experience, enquiry reference, status). Visitors see free days, and choosing one creates an enquiry that Andrew confirms. No new infrastructure is needed.

### Content model (first pass, to refine)

| Entity | Notes |
|---|---|
| `page` | One row per page. `sections` as structured JSON in draft and published. |
| `collection` | Name, slug, sort order, visible. Created inline from the shop item form. |
| `shop_item` | Collection, name, description, optional price text, main photo plus extras, enquiry type, visible, sort order. |
| `project` | Title, summary, cover photo, featured, visible, sort order. |
| `project_step` | Project, title, photo, caption, sort order. Steps are user-defined. Plus the testimonial on the project. |
| `experience` | Two experiences: description, duration, price, visible. Plus the "what to expect" steps and booking mode. |
| `photo` | File key, original name, description, dimensions, uploaded at. |
| `enquiry` | Name, email, phone, topic, item, message, attachment, status, received at. |
| `setting` | Business name, tagline, notification email, phone, social URLs, footer text. |
| `user` | Name, email, password hash, role. |
| `publish_log` | Who published, when, and what changed. |

Open: a "Manage collections" screen (rename, reorder, hide, delete) is not in the wireframes yet. Collection names appear on the public Shop page as tabs and headings, so Andrew will probably need it.

## 7. Hosting

Recommended: an app host plus managed Postgres plus object storage.

| Part | Option | Notes |
|---|---|---|
| App | Render web service (Frankfurt region) | Published guides put small services from about $7 a month with fixed pricing. Fly.io and Railway are alternatives. Railway meters usage. |
| Database | Render Postgres, or Neon free plan | Render Postgres from about $6 a month. Neon's free plan has no time limit and sleeps after 5 minutes idle, waking in a few hundred milliseconds. Supabase's free plan pauses after a week of inactivity, so it is less suitable here. |
| Photos | Cloudflare R2 or Backblaze B2 | Check the current free allowance. |
| Email | Resend or Postmark | Needs SPF and DKIM records on the domain. See section 8. |
| Spam | Cloudflare Turnstile | Free. |

Expected cost is roughly $7 to $13 a month. **Verify current prices, free tier limits and backup retention before choosing.**

Sources (rephrased, checked December 2026):

- https://codaracloud.com/es/guides/render-vs-railway-vs-fly-io
- https://hackceleration.com/labs/alternatives/fly-io-alternatives
- https://neon.com/faqs/free-plan-limits-and-quotas
- https://neon.com/guides/neon-vs-supabase-free-plan

### Backups

Confirm the backup retention of the chosen database plan. Add a scheduled `pg_dump` to object storage as a second copy. Test a restore at least once before launch.

### Environments

- `new.chimpsforge.com` as staging while the site is built.
- Deploy from Git. Prefer infrastructure as code (for example a `render.yaml`) so the setup is reproducible.
- Keep secrets in the host's environment settings, never in the repo.

## 8. Going live

1. Find out where the current site is hosted, who controls it, and who has the domain registrar login. The domain is not registered through Wix and the email is not through Wix.
2. Ask the previous developer for a content and photo export, and whether any agreement covers handover.
3. Build and test on staging.
4. Lower the DNS TTL a day before the switch, then repoint the website records.
5. Leave existing MX (email) records untouched. A domain can only have one SPF record, so merge the sending service's SPF include into the existing record. Add the DKIM records the sending service gives you.
6. Keep a list of the current page addresses and add 301 redirects for any that change.
7. Keep the old site available until the new one has run cleanly for a few days.
8. Create the hosting, database, storage and email accounts under Andrew's name, with the developer added as a collaborator, so the business does not depend on a personal login.

## 9. Delivery order

1. Public site from the wireframe, reading content from Postgres.
2. Auth, photo library, shop items and collections, page section editors.
3. Enquiries inbox, contact form and the Publish flow.
4. Signature project stories and Settings.
5. Experience booking calendar.

Support plan: write a one-page guide for Andrew, and agree how he reaches the developer. A custom admin that only one person understands is a risk for the business.

## 10. Outstanding items

- Andrew's Facebook and Instagram URLs.
- His own photography to replace the placeholders. The photos in the wireframes came from his spreadsheet mock-up.
- Typos and a stray "04. Bring Your Own Idea" label in his spreadsheet copy.
- Confirm the brand colours against his current site.
- Prices, duration and availability for the two experiences are blank.
- Language and framework details are decided (React 19, TypeScript, Node, Fastify, Postgres). Choice of ORM or query builder (for example Drizzle or Kysely) and migration tool is **Open**.
- Where the current site is hosted and who controls the domain: **Open**.
