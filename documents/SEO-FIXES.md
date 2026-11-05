# SEO fixes — 5 November 2026

The audited source changes are complete and tested locally. They have not been published to MathsTutorHelp.com.

## Changes

- Connected all eight previously disconnected pages through relevant links on the Maths Tuition, About, Online Maths Courses and Python pathway pages. Kept the existing routes and the maths-first navigation; Prices remains out of the main menu.
- Gave Maths Tuition a distinct one-to-one/live-online H1 and concise metadata. Added lesson steps, the owner's genuine testimonials, area guidance and level-specific enquiry links, using existing components and styles.
- Fixed contact prefilling for KS3, GCSE, IGCSE, Functional Skills and A-Level without changing form submission behaviour.
- Expanded the Levenshulme and online-group enquiry pages with practical guidance, clear next steps and FAQs. Kept unconfirmed arrangements as questions to ask, rather than business claims.
- Moved the three owner-supplied testimonials into one editable data file and reused them on the homepage, About and Maths Tuition pages. Removed invented result-story samples and all visible business-detail placeholders.
- Replaced unfinished pricing fields with clear booking guidance. Standardised one-to-one location wording without assigning the group venue to individual tuition.
- Shortened lengthy titles and descriptions, including course metadata. Added visible blog bylines linked to the tutor profile and matching author URLs in Article markup.
- Added hourly Service offers to Maths Tuition. Distinguished monthly membership prices from hourly tuition prices in offer markup and removed unconfirmed InStock claims.
- Corrected recurring GCSE lesson schema using the existing programme dates, including all seven holiday Sundays. The two detail pages and group overview share one schedule helper.
- Removed the school postcode from the business address markup. The confirmed school address remains attached to the group-class venue.

## Files changed in this SEO-fix pass

### Shared content and helpers

- `src/data/testimonials.ts` (new)
- `src/utils/gcseSchedule.ts` (new)
- `src/utils/siteDetails.ts`
- `src/utils/educationEvent.ts`
- `src/utils/onlineCourses.ts`
- `src/utils/blogPosts.ts`
- `src/components/common/StructuredData.astro`

### Pages and templates

- `src/pages/index.astro`
- `src/pages/pricing.astro`
- `src/pages/maths-tuition.astro`
- `src/pages/contact.astro`
- `src/pages/about.astro`
- `src/pages/maths-tutor-levenshulme.astro`
- `src/pages/gcse-maths-tutor-manchester.astro`
- `src/pages/online-group-classes.astro`
- `src/pages/online-tuition.astro`
- `src/pages/[onlineCourse].astro`
- `src/pages/maths-level.astro`
- `src/pages/computer-science.astro`
- `src/pages/work-with-mth.astro`
- `src/pages/blog/[slug].astro`
- `src/pages/gcse-classes.astro`
- `src/pages/gcse-foundation-maths-classes-manchester.astro`
- `src/pages/gcse-revision-class-higher-manchester.astro`

Earlier approved header, navigation and homepage edits are also still in the working tree. They have been preserved.

## Verification

- `npm run build`: passed.
- `npm run check`: passed (Astro: zero errors/warnings/hints; ESLint and Prettier passed).
- Audited all 39 indexable pages: unique titles and descriptions, one H1 each, logical heading levels, self-referencing canonicals and a matching sitemap.
- No disconnected pages, broken internal page/file links, invalid fragment targets or visible placeholders in generated HTML.
- All generated JSON-LD parsed. This is a syntax and semantic check, not a guarantee of Google rich-result eligibility.
- Verified that both recurring GCSE schedules reproduce all 30 taught dates and seven holiday exclusions in the displayed programme data, with Europe/London times.
- Verified hourly Service prices, monthly membership units, the four-question Maths Tuition FAQ and all five level-specific enquiry links.
- Firefox: nine representative page templates at 375px and 1280px passed width, horizontal-overflow and H1 checks. The five contact query parameters produced the correct message and enquiry type. No form submissions were made.

## Owner information and external work still needed

There are no visible placeholder slots left. The following facts remain unconfirmed, so the site tells visitors to ask before booking:

- Exact one-to-one lesson venue and individual lesson length.
- Payment timing and payment methods.
- Cancellation notice and six-lesson block expiry/transfer arrangements.
- Verified individual student results, if a Results section is wanted later.

Google Search Console, Google Business Profile, a valid analytics account/ID and real-user Core Web Vitals require account data that is not available in this repository. No tracking ID, reviews, rankings or performance scores have been invented. Review indexed pages, search queries, consultation/enquiry conversions and real-user performance once account access is available.

The site is hosted on static GitHub Pages. Existing legacy paths use immediate HTML meta-refresh redirects with noindex directives. They remain functional; they are not HTTP 301 redirects. A true server-side 301 requires a host or edge service with redirect support. No hosting migration or ineffective redirect configuration has been added.

## Publishing

Review this change set before publishing. The existing `.github/workflows/deploy.yml` builds, checks and deploys `main` on push. No commit, push, deployment, DNS change or external account update was performed as part of this fix pass. After deployment, recheck the public sitemap, key pages, preferred domain and enquiry links; inspect the changed pages in Search Console when available.
