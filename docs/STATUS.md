# Mr. Tux — project status

Last updated 2026-09-28. This replaces the old root-level `roadmap.md`, which described an
earlier design direction (Playfair Display / Jost, gold accents) that's since been replaced.

## Fulfillment model (important — read before touching copy)

Mr. Tux is **pickup, not delivery**. A customer fills out Start Your Order online (occasion,
estimated size, look, T&Cs), then comes into the shop to get fitted to their exact size in
person and pick up their order. Nothing ships to the customer. Returns are flexible: drop it
back at the shop, or mail it with the prepaid label — customer's choice. If you see copy
anywhere that says "delivered," "ships to you," "two sizes shipped," or similar, that's a bug —
flag it.

Internally, `PlacedOrder`/`EventDetails` fields and the Supabase `orders` table still use
`delivery_from` / `delivery_to` column and variable names (kept to avoid a schema migration),
but every user-facing label now calls this the "pickup window." See the note in
`src/lib/dates.ts`.

## MVP direction (Oct 2026) — supersedes anything below about ordering

The site launches as an **appointment-first facelift** of the shop's current offering; online
ordering is a later phase. What changed:

- `/book` is the single funnel: **Book an Appointment** (register wedding/event → Calendly) and
  **Submit Your Measurements** (out-of-town guests: about you → sizes → Calendly). Every CTA
  points here. `/start-your-order`, `/appointment` and `/wedding-parties` redirect to it.
- **Appointments** travel inside the Calendly booking as prefilled answers — no database write.
  **Submitted measurements do NOT use Calendly:** step 3 is a review + "Send My Measurements"
  button that POSTs to Web3Forms (free, 250/mo), which emails `SITE.salesEmail`. Setup: go to
  web3forms.com, enter sales@mrtuxstyles.com, copy the emailed access key into
  `SITE.web3formsKey` in `src/lib/site.ts`. Until set, the button opens the visitor's email app
  with the details filled in (fallback). Calendly: ONE event type (`SITE.calendlyUrl`) with
  Invitee Questions in this exact order:
  - Appointment: Phone, Booking for (Wedding party / Myself),
    Occasion, Event date, Groom & bride, Party size, Formality, Notes (long text), Height, Weight.
    (Wedding-only answers are blank for "Myself" bookings; Height/Weight are "Myself"-only. For a
    wedding party, Notes also carries the wedding location, how they heard, first-store-visited
    and the party roster — Calendly allows 10 questions max.)
- **PHASE 2 PLAN (Dec 2026, agreed with Cora):** (1) Vercel `/api` serverless functions; secrets
  (Suit Tracker key, Clover keys, Supabase service key) live ONLY in Vercel Environment Variables,
  never in code/chat. (2) Clover Hosted Checkout for the measurements deposit (replaces the
  "we'll email you a link" text). (3) Supabase phone (SMS code) login + profile: customer info,
  card on file (Clover iframe token; store only token/last4/exp), sizes, rental history. (4) Suit
  Tracker linked to the profile by phone/email to show who is ready to rent again; "Rent again"
  button -> pay deposit -> staff calls to schedule pickup, calendar invite by email/.ics. (5) Card
  expiry alerts (scheduled job) + card must be on file. (6) Delete-my-data (Privacy updated).
  (7) Occasion filter on /collection (needs occasion tags per look) + link "Events we dress".
  (8) Original mascot for the measuring guide. (9) ADA/WCAG audit. Calendly individual windows:
  Tue 12-6, Thu 12-6, Sat 2-4 (Cora sets in Calendly; may need a separate individual event type).
- **Measurements form (Dec 2026):** removed inseam, shoulder, belt size, shoe width; everyday sizes
  are dropdowns; deposit is **$100** (`SITE.measurementsDeposit`).
- **Deposit (Dec 2026): Submit Your Measurements only** (out-of-town guests). Appointments stay
  no-deposit online. After sending measurements, the thank-you screen shows a "Pay $100 Deposit"
  button linking to `SITE.depositPaymentUrl` (hosted payment link; platform pending). While that
  is "", it says we'll email a payment link within one business day, and the sales email notes
  "send payment link". Amount text lives in `SITE.measurementsDeposit`. Terms, FAQ and /book intro
  updated. Confirm the $50 counts toward the in-store first payment.
- **Our Story** restored to the August copy (Joe, Ani, Jose; "Since 1977" — confirm).
- **Shareable wedding link:** only shown after a *Wedding party* appointment is filled in
  (details step + again on the closing screen). It's stateless — `/book?for=measurements&wedding=<name>&date=<date>` —
  so nothing is stored; guests who open it land on Submit Your Measurements with the wedding
  already filled in. Built in `ShareBox` in `src/pages/Book.tsx`.
- **Harmonized with the in-store paperwork (Oct 2026).** Rule: only ask what staff can't fill in
  themselves. Wedding party: date, groom (bride optional), party size, contact, then an optional
  party roster (roles from the in-store "Wedding Party Info" sheet) that rides in the share link
  as `party=Role~Name|Role~Name` so out-of-town guests pick their name from a dropdown. Optional
  extras (location, how heard, first store) are tucked into a collapsed section. Not asked online
  on purpose: address, styles/prices, driver's license, card/payment. Measurements form adds
  outseam, coat length and shoe width (the legacy site form's fields). Names in the share link
  are visible in the URL — fine for a wedding party, revisit if the shop adds accounts.
- **RESOLVED (Oct 2026):** web copy stays "no deposit online"; Terms/FAQs now say a **first
  payment** is taken in store: **$50 wedding party / $100 individual** (non-refundable if
  cancelled — confirm the wedding $50 is non-refundable too). Hours follow the contract (Tue–Fri 12–6, Sat 11–5; Sun–Mon "Closed" is
  an assumption — confirm). Returns are due the day after the event, $50/day late fee; pickup
  Wed/Thu after 2pm, Fri after 1pm. "4-day rental" labels removed. Original contradictions
  for reference:
  1. Site says "no deposit" in many places; the rental contract says a **$100 non-refundable
     first payment** is required (the in-store order sheet says $50, the old web form says $100).
  2. Hours: site says Mon–Fri 10–7, Sat 10–5, Sun by appt; the contract prints Tue–Fri 12–6,
     Sat 11–5.
  3. Terms: contract has a **$50/day late fee**, return the day after the use date, final try-on
     required, damage waiver, pickup Wed/Thu after 2pm, Fri after 1pm. Site copy says "4-day
     rental / return by". Entire party must be fitted within 30 days of reservation; changes
     due one month before the wedding.
- **Hover photos:** a look can carry an optional `hoverImage` (`src/data/looks.ts`); its card on
  the homepage teaser and `/collection` fades to it on hover (`LookCardImage`). Done so far:
  GiNovia Becket, Ike Behar Blake, Couture Dominic, Ike Behar Waverly. The homepage teaser's 4th
  slot was switched from Marbella (burgundy) to Waverly (white) because the only 4th photo was a
  white shawl dinner jacket. Swap back once there's a burgundy Marbella photo.
- Hidden, not deleted: header bag icon, Add to Bag / size box / accessories picker on look
  detail. `/bag`, `/order/:ref` and Account still exist. Restore from git when ordering goes live.
- Real phone number is in `SITE.phone` (305.595.0709); used on look detail, footer, JSON-LD.
- Still pending from client feedback: hover photos + filters on /collection (waiting on real
  photos; best-sellers and event tagging unknown yet), event types linking to the collection,
  Our Story photo, and the copy audit (run it against this new structure).

## Live

- Full site: Home, Collection, Look detail, Start Your Order (the single funnel — see below),
  Our Story, Come See Us, Bag, Order Confirmation, Account, FAQs, Blog, Terms, Privacy
- Design system: cream background, ink/oxblood accents, NewYork display font (licensed),
  Montserrat body text
- Collection page: full catalog, all 62 styles from the real Mr. Tux inventory sheet
  (Black/Grey/Blue/Tan & Beige/White/Others) — real names, style numbers, fabric details.
  The homepage teaser ("Four ways to be correct") still only shows 4 curated looks
  (`FEATURED_LOOK_IDS` in `src/pages/Home.tsx`); the full list lives at `/collection`.
- Every CTA site-wide (nav, footer, homepage, FAQs, Our Story, Come See Us) points at
  `/start-your-order`. `/appointment` and `/wedding-parties` are now just redirects there, kept
  only so old bookmarks/links don't 404.
- SEO: per-page titles/descriptions, og/twitter tags, robots.txt, sitemap.xml, JSON-LD
  (ClothingStore + FAQPage)
- Supabase backend is **live** — accounts, size-profile sync, and order intake are connected
- Start Your Order is the single funnel every CTA on the site leads to (For Myself / For a
  Wedding Party fork up top). The two paths now have different lengths, because a wedding
  inquiry needs much less up front than a solo rental:
  - **For myself** — 4 steps: occasion & contact + T&Cs checkbox → sizes → choose a look →
    book a visit via Calendly.
  - **For a wedding party** — 2 steps: one short intake (wedding date, party size, formality,
    contact info, optional comments, T&Cs checkbox) → straight to booking a consult via
    Calendly. Sizes and look selection for the whole party happen with staff in person, not
    through the web form.
  `/appointment` and `/wedding-parties` still just redirect here for old links/bookmarks.
- **Calendly prefill** — both paths pass the visitor's name and email to Calendly automatically
  (Calendly's native fields). Everything else they typed (phone, occasion/wedding date, height/
  weight or party size/formality, comments) is passed too, as `a1`, `a2`, `a3`... query params —
  but those only show up on the booking/calendar invite once you add matching "Invitee
  Questions" in your Calendly event type, **in this exact order**:
  - For a solo booking (`SITE.calendlyUrl`): Phone, Occasion, Height, Weight, Notes.
  - For a wedding consult (`SITE.calendlyUrlWedding`): Phone, Wedding date, Party size,
    Formality, Notes.
  Calendly → Event Types → open the event → Edit → "Invitee Questions" → add one question per
  item above, in that order (the wording of the question doesn't matter, only the order).
  `SITE.calendlyUrlWedding` in `src/lib/site.ts` currently points at the same link as
  `SITE.calendlyUrl` — create a second Calendly event type for wedding consults (longer time
  slot makes sense) and swap its link in once you have it, so the two question sets don't
  collide on one event type.

## Known placeholders (need real input before launch)

- **Collection photos** — all 62 looks still show one of 4 old placeholder stock photos,
  cycled in rotation (`LOOK_IMAGES` in `src/data/looks.ts`), so the grid repeats the same
  handful of images many times over. Waiting on real photos pulled from the Drive photo
  library, or uploaded directly, to replace them one by one.
- **Pricing** — every look carries a placeholder $189 / 4-day rental internally (not shown
  to customers — see "Prices vary" copy). Needs real per-style rates for staff records.
- **Contact info** — phone number and social links (Instagram/Facebook/TikTok) in
  `src/lib/site.ts` are still generic placeholders. Address is correct.
- **Backend** — Supabase project is connected (URL + anon key set in `.env.local` locally and
  in Vercel's project env vars). `supabase/migrations/0001_init.sql` created `profiles`
  (auto-created per signup, `is_staff` flag for team access), `size_profiles`, and `orders`,
  all with row-level security. Passwordless (magic-link) sign-in lives on the Account page;
  guests still work exactly as before on localStorage, with orders synced to Supabase either
  way (guest orders carry `guest_name`/`guest_email` for staff follow-up).
- **Analytics** — no Google Analytics / measurement ID wired in yet.
- **Legal review** — Terms & Privacy pages haven't had a legal pass.

## Client feedback (Oct 2026 — "Mr. Tux Website Feedback.pdf", 7 annotated screenshots)

**Not yet applied — pending decisions below. Do the copy audit AFTER the structure changes.**

1. **Core change:** the shop can't take orders yet. "Start Your Order" (header, hero, bands, funnel
   page) should become two actions: **Book an Appointment** and **Submit Your Measurements**
   (for out-of-town wedding guests). Priority = wedding appointment submission + guest
   measurements.
2. **Start Your Order page:** same split. Appointment path keeps the current questions and the
   Calendly embed. Wanted: register the wedding (no fee) and book the appointment in one go.
3. **Home, "In person" band** → appointment feature for groom/wedding party's first visit.
   Suggested copy: "Come In and Meet With Us" / "A Wedding Consultant, a Mirror, and the full
   collection in your hands."
4. **Home, "Groups" band** → button "Submit Your Measurements"; copy "One Look, every man,
   wherever they Live."
5. **Home, collection teaser:** keep the 4 colors; rotate in new/popular items by season.
6. **Events we dress:** link each event type to the collection (filterable). Reword "Cruises &
   Formal Nights" to say we serve clients traveling to their events.
7. **Our Story photo:** owner is looking for an older photo of his dad; otherwise we generate one.
8. **Collection page:** keep the flat-lay look but swap to a stock/real photo on hover. Add
   filters: color, suit vs tux, best sellers.
9. **Look detail:** "What's included" = jacket, pants, shirt, accessories (tie, vest,
   suspenders, etc.), jewelry (studs & cufflinks). Remove the "set up your sizes" box — replace
   with a call / get-directions CTA ("still trying to get customers in the door"). Remove the
   accessories picker for now.

## Open decisions

- Whether `/collection` needs a color-family filter or sort now that it lists all 62 styles
  instead of 6 — currently one long 2-column scroll, grouped in the order they appear in
  `src/data/looks.ts` (Black, Grey, Blue, Tan & Beige, White, Others).
- Wedding-party pricing rules (volume discount? flat group rate?)
- Exact pickup/return timing: `rentalWindow()` in `src/lib/dates.ts` currently computes "ready
  2–3 days before the event, due back `rentalDays` (4) after pickup opens" — this was the old
  shipping-era placeholder math, just relabeled. Confirm whether that's the real pickup lead
  time and return grace period, or if it should change now that it's in-store.
