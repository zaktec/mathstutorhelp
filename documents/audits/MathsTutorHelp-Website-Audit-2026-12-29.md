# MathsTutorHelp website audit

Date: 29 December 2026

## Executive assessment

**Recommendation: continue and simplify. Keep the current static website and improve the booking journey before adding more features.**

MathsTutorHelp has a credible, specific offer: a named teacher, small Sunday GCSE groups in Levenshulme, clear hourly tuition rates, and supported online courses. The current local homepage is substantially clearer than the older public version. A rebuild, custom dashboard or public AI chatbot would be a poor first investment.

The most urgent verified problem is commercial consistency. The live external GCSE interest form advertises advance booking at **£16 per lesson**, while the website advertises **£100 for six lessons**. It also labels Foundation **grades 4–5**, while current group-class pages say **grades 3–5**. The GCSE flyer in the gallery repeats the older claims. This is a customer-facing discrepancy, not a hypothetical technical issue.

Overall assessment: **7.3/10**, a judgement of the current local site and its connected public journeys, rather than a certification or an industry benchmark.

## Evidence and scope

The supplied audit prompt contained a URL placeholder. This audit uses the established project: https://mathstutorhelp.com/ and http://localhost:4321/.

Verified work:

- Crawled 53 local HTML routes, including redirects, the error page and the admin entry point.
- Navigated all 47 content routes at 375px, 768px and 1440px: 141 rendered-layout checks.
- Requested all 53 corresponding public URLs; all named public URLs returned HTTP 200, including static redirect documents and `/404.html`. A genuinely nonexistent public URL returned HTTP 404 correctly.
- Checked internal page/file link targets and fragment IDs: no broken references found in the crawl.
- Checked headings, metadata, image alt attributes, JSON-LD parsing, menus, representative accordions, gallery keyboard controls and enquiry-form states.
- Inspected public HAiBL login, group registration, online-course enquiry, Coding Club enquiry and Google consultation booking entry points. No accounts, appointments or real enquiries were created.
- Ran `npm run check`: Astro, ESLint and Prettier passed. Astro reported zero errors, warnings and hints.
- Ran `npm audit --omit=dev`: zero reported production dependency vulnerabilities at the time of this audit. This does not assess the separate HAiBL service or prove that the software is vulnerability-free.

Important distinctions:

- **Local/current:** includes the Inter fix, revised homepage styles, restored trust tiles, simplified GCSE page, updated footer and Computer Science rates.
- **Live/public:** still has the quoted font-variable error and older homepage button wording. Its browser loaded no Inter font resource in the tested visit. Do not rewrite already-fixed local code; treat this as an approval-dependent release gap.
- Local `/admin/` returned the development error page, while public `/admin/` loaded the Decap GitHub login. This is a local static-directory routing difference, not a verified live CMS outage.
- Security observations are passive. No exploit attempts, authentication attacks, access-control bypass attempts or intrusive scans were performed.

Not verified: genuine email delivery, payment processing, refunds, authenticated portal screens, account permissions, database access, server-side rate limiting, backup restoration, processor contracts, qualifications, testimonial permissions, actual course readiness, Search Console, conversion data, field Core Web Vitals, real iOS/Android devices or a full assistive-technology audit.

## 1. Structure and information architecture

The route inventory contains **39 indexable content pages**, eight secondary blog archives, four redirect aliases, one CMS entry point and one error document. The full route-by-route inventory is appended below.

| Page family                                                  | Purpose                                          | Assessment                                                                                                                                            |
| ------------------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                          | Introduce the tutor and route enquiries          | Retain. Current local version is clearer; the first visible offer could still show Sunday times and price earlier.                                    |
| `/gcse-classes/` and two individual class pages              | Compare groups, then inspect programmes          | A sensible hierarchy. Both PDFs exist and return `application/pdf` publicly. Keep the short comparison page and detailed programmes.                  |
| `/maths-tuition/`, `/maths-level/`                           | Explain live tuition and supported levels        | Useful, but level descriptions overlap with course landing pages. Clearly distinguish live teaching from memberships.                                 |
| `/online-tuition/` and ten course landing pages              | Explain plans, one-off access and subjects       | Retain the commercial offer; reduce repeated decision points and carry course selections into the enquiry form.                                       |
| `/pricing/`                                                  | Compare costs                                    | Clear basic rates and monthly plans; omits the £99 option and Coding Club price/status.                                                               |
| `/computer-science/`                                         | GCSE Computer Science plus Coding Club           | Two different buying journeys share a page. Keep them visibly separate; Coding Club is interest-only. Current local page includes confirmed CS rates. |
| `/contact/`                                                  | Enquire through form, WhatsApp, call or calendar | Functional client states, but the form comes before quick-contact options on mobile.                                                                  |
| `/about/`, `/gallery/`                                       | Establish trust                                  | Useful. Add the exact owner-supplied qualifications after approval; reconcile outdated artwork and fix the gallery dialog.                            |
| `/gcse-maths-tutor-manchester/`, `/maths-tutor-levenshulme/` | Local search entry points                        | Potentially useful if each answers a distinct local need. Review Search Console before merging or deleting.                                           |
| `/online-group-classes/`                                     | Register interest in a separate group offer      | Clear interest-only page; keep out of the main decision path unless the service has demand.                                                           |
| `/blog/` and eight articles                                  | Parent education and search discovery            | Retain useful articles. There is no need for a site-wide search feature at this content volume.                                                       |
| `/resources/`                                                | External revision links                          | Useful support content; the checked external destinations responded successfully.                                                                     |
| `/work-with-mth/`                                            | Tutor, helper and volunteer enquiries            | Retain only if recruitment is active; otherwise remove promotional links or label the status clearly.                                                 |
| Terms, Privacy and Safeguarding                              | Explain responsibilities and data handling       | Retain; clarify policies rather than adding more reassuring but vague sentences.                                                                      |

Navigation is now reasonably compact. The header has six main links plus consultation and Student login; the footer has three groups. Student login was visible in the expanded mobile menu, and Escape closed the menu and returned focus correctly.

The existing legacy URLs should remain redirects. Their absence from normal navigation is appropriate. Static hosting returns redirect documents rather than server-side 301 responses; an edge redirect is an optional later improvement, not a reason to break old URLs.

## 2. UI/UX and design

### What works

- Recognisable navy, white, amber and teal palette.
- Strong primary buttons and a named tutor with a teaching image.
- Current local homepage has consistent light-mode cards, Inter typography, clear headings and a responsive review layout.
- No horizontal overflow or broken loaded images in the 141 content-page viewport checks.
- Detailed programmes use expandable blocks rather than exposing every topic at once.

### Verified improvements

1. **Contact ordering:** `contact.astro` sets the quick-contact aside to `order-2` on small screens and the form to `order-1`. Parents must pass the form to reach the full WhatsApp/call cards. Put the easiest contact method first.
2. **Long online decision path:** `/online-tuition/` presents format choice, plans, course cards, additional courses, one-off access, FAQs and another enquiry panel. Keep the content but provide a short route through it: format → subject → support level → enquiry.
3. **Secondary styling consistency:** homepage cards now differ from the older generic `Features`, `Hero`, `FAQs` and `CallToAction` combinations elsewhere. Standardise spacing and card treatments gradually; do not redesign all pages at once.
4. **Long button labels:** mobile screenshots show multi-line labels on several older call-to-action panels. Shorten labels while keeping accessible purpose clear and preserving URLs.
5. **Homepage information order:** Sunday times, location and the lesson price should be visible near the introduction if group classes are the main campaign. Avoid adding another large section.

No broad colour-contrast failure was established. The recent homepage checks measured text contrast above 4.5:1 in both themes. That result is not a full contrast certification for every page, state and image.

## 3. Functionality and user journeys

| Journey                                        | Observed result                                                                                                                      | Recommendation                                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| GCSE comparison → Foundation/Higher            | Both programme links present and correct                                                                                             | Retain.                                                                                   |
| Class page → PDF                               | Both public files returned HTTP 200 with PDF content type                                                                            | Retain; review programme content each academic year.                                      |
| GCSE enquiry → HAiBL                           | Form loads, but advance price and Foundation grade range conflict with the website                                                   | Correct the shared commercial facts before further promotion.                             |
| Online plan → local enquiry                    | `enquiry=online&plan=silver` preselects the plan and opens relevant optional details                                                 | Retain this useful behaviour.                                                             |
| Specific course → local enquiry                | Shared `registerInterestUrl` carries `enquiry=online`, but not the selected course                                                   | Carry the course slug and readable course name through to the form and submitted enquiry. |
| Adult Functional Skills → external course form | Year group is required, but options run only from Year 6 to Year 13                                                                  | Add Adult/Other with suitable validation in HAiBL.                                        |
| Programming Part 2 → external course choices   | Part 2 is a local landing page but not a distinct option in the external course dropdown                                             | Map it to the pathway explicitly or add an appropriate choice.                            |
| Contact success                                | In-browser API stub displays confirmation, hides the form and focuses the success message                                            | Client behaviour verified; actual delivery remains untested.                              |
| Contact server error                           | Stubbed HTTP 503 displays a useful error and re-enables the button                                                                   | Retain.                                                                                   |
| Contact rate limit                             | Stubbed HTTP 429 disables submission, shows a countdown and re-enables afterwards                                                    | Client behaviour verified; backend enforcement was not tested.                            |
| Calendar                                       | Public booking screen and available time controls loaded                                                                             | No appointment reserved; confirmation workflow not verified.                              |
| Student login                                  | Public username/password, password visibility and recovery controls present                                                          | No authenticated dashboard or account permissions tested.                                 |
| Gallery                                        | Next/previous and Escape work, but opening leaves focus on a thumbnail outside the modal; Tab moves to the next background thumbnail | Add initial focus, a focus trap, background inertness and reliable focus restoration.     |
| Native course disclosure                       | Keyboard focus plus Enter opens the disclosure                                                                                       | Retain native controls.                                                                   |

The contact API allows the production origin in its preflight response and rejects localhost. The localhost restriction is expected; it is not evidence that the public form is broken. Tests used synthetic values and mocked responses; no real enquiry was intentionally submitted.

There is no native checkout or on-site student dashboard in this repository. These are external/manual journeys, not automatically incomplete features. Explain what happens after an enquiry, when access is granted and how payment is arranged. Verify the promise of immediate unlocking against the actual fulfilment process.

## 4. Technical architecture and performance

### Stack and maintainability

- Astro 7 static output, TypeScript, Tailwind CSS 4 and Astro components.
- Central pricing/location configuration in `siteDetails.ts`; course and plan data in `onlineCourses.ts`.
- Blog content generated from TypeScript data; class programmes generated from JSON.
- GitHub Pages deployment workflow runs checks and a build before publishing.
- HAiBL provides the enquiry API, registration pages and login. Google Calendar handles consultations.
- Decap CMS exposes editing of legal/safeguarding Markdown through GitHub. Its script is loaded from a floating `@^3.0.0` CDN URL.
- No local database, payment backend or authenticated student application was found in the site source.

This is an appropriate architecture for a small tuition business. Static pages scale well; tutor time, course fulfilment and external-service reliability are the limiting factors.

Technical debt is modest. Some course objects still contain per-course `packageIncludes` arrays, while the landing-page template renders the shared global array. Consolidate or deliberately use these fields so future edits do not silently affect unused data. Review whether the CMS and unused integrations are worth maintaining before removing anything.

### Performance evidence

- Built shared CSS: approximately **86 KB uncompressed**.
- A sampled live homepage hero WebP was approximately **10 KB decoded resource-body size** in that browser visit.
- The original Coding Club PNG is approximately **1.62 MB**, principally relevant when the gallery opens the full-size image; card thumbnails use responsive WebP assets.
- A cached, unthrottled 375px public-homepage sample reported about 200ms TTFB, 264ms FCP/LCP and no observed layout shifts. This is **not** a representative mobile benchmark, a field Core Web Vitals pass or a Lighthouse score.
- The live homepage did not request Inter because its older CSS still contains the quoted-variable error. The local fix was previously browser-verified.

Next steps: run uncached, throttled Lighthouse/PageSpeed tests on the public homepage, contact page and online-course page after an approved release. Check field metrics in Search Console if available. Avoid adding optimisation packages before measurements identify a real problem.

`public/_headers` is not effective response-header configuration for the observed GitHub Pages host. The inspected public responses showed a 600-second cache policy, not the immutable policy written in that file. Only use long immutable caching for content-hashed assets, not stable filenames that may change.

## 5. Security and UK privacy review

### Verified positives

- Public site and external booking pages load over HTTPS.
- Public site sends HSTS.
- HAiBL sends CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, a referrer policy and a permissions policy on the sampled login and registration pages.
- Production contact preflight permits the expected website origin.
- Contact UI has a honeypot field, timing metadata, duplicate-submission protection, timeout handling and a rate-limit display. These are not proof of equivalent server-side controls.
- No production dependency advisories were reported by the npm audit performed.

### Hardening and compliance gaps

1. The sampled main-site responses did not include CSP, frame protection, `nosniff`, Referrer-Policy or Permissions-Policy. These are hardening opportunities, not proof of an exploitable vulnerability. Where response headers are needed, use hosting/edge configuration that actually supports them; `_headers` alone will not do this on GitHub Pages.
2. The CMS uses a floating third-party script version. Pin a reviewed release and consider integrity controls where feasible. Require appropriate GitHub access controls and MFA for editors; neither editor permissions nor MFA were audited.
3. Terms and Privacy still show **21 June 2026**, despite later wording changes in the current source. Date future revisions honestly and keep a policy revision record.
4. Terms leave missed-session, transfer and refund arrangements to later confirmation. Obtain the owner's rules and appropriate legal review; do not invent these policies.
5. Privacy retention wording is broad. Record actual retention periods or usable criteria; confirm controller identity/contact, processor arrangements and international transfers where applicable. Do not publish a home address merely to make the notice longer.
6. Clarify the form checkbox's role: the privacy notice describes legitimate interests for enquiries, while the form uses an agreement/consent statement. Obtain advice on a consistent lawful basis rather than treating consent as a universal solution.
7. Assess child-friendly privacy information and age-appropriate safeguards for the external learning portal. A public marketing site and an authenticated student service need different scrutiny.

The source has no active Google Analytics ID, and the sampled public homepage exposed no cookies or tracking resources. There is no basis here to recommend a cookie banner simply for appearance. Before adding analytics or AI integrations, reassess PECR/UK GDPR requirements, applicable exemptions, disclosures and consent. ICO guidance is evolving; this audit is not legal certification.

References: [ICO privacy notices and cookies](https://cy.ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail/), [ICO children's data rights](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/children-and-the-uk-gdpr/what-data-protection-rights-do-children-have), [ICO storage/access exceptions](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/?search=iss).

## 6. SEO and content

Verified strengths:

- Distinct titles and descriptions on the main crawled content pages.
- One H1 per content page; no heading-level skips found by the rendered checks.
- Canonicals, sitemap, robots directives and structured data are implemented.
- Blog tag archives and page two are `noindex, follow` and excluded from the sitemap.
- JSON-LD parsed successfully in the local crawl. Parsing is not equivalent to Google rich-result eligibility.
- No missing alt attributes found in the crawl; meaningful alternative text quality still needs editorial judgement.
- Internal page/file and fragment references resolved; resource-site links checked returned successfully.

Specific improvements:

- Reconcile the group registration form and gallery artwork before further SEO promotion. The live GCSE flyer was byte-for-byte identical to the local conflicting image.
- `/pricing/` should provide a complete summary, including £99 for one year's one-off access and the Coding Club's interest-only status. Avoid wording that implies annual automatic renewal.
- Add the exact qualifications supplied by the owner to `/about/`, with approval. The current About page uses generic qualification wording.
- Clarify group Foundation grades 3–5 versus the separate online Foundation course aimed at grades 4–5.
- Consolidate the distinct intent of local landing pages rather than deleting them without search-performance data.
- Review the two 2019 articles for accuracy. Old publication dates alone do not make useful advice obsolete; use a separate updated date for genuine revisions.
- Add a focused January joining update if the owner approves the campaign. The schedule supports the planned restart, but the site needs an expiry plan for seasonal copy.
- Maintain one source of truth for prices and status across the website, posters, PDFs and HAiBL. The repository alone cannot control external form copy.

No keyword rankings, search demand volumes, organic traffic, backlinks or rich-result eligibility were verified. Candidate content themes are local Sunday GCSE classes, Foundation/Higher choice, mock-result support and the distinction between live tuition and course memberships.

## 7. Business and commercial viability

### Positioning

The strongest proposition is **personal teaching by Mr Sheraz, small local GCSE groups and clear prices**. Broad subject lists, numerous course pages and multiple enquiry routes can dilute that proposition.

Retain a simple order of priority: Sunday GCSE groups → live one-to-one tuition → supported courses → interest-only Coding Club. This is a strategic recommendation, not verified revenue attribution.

Relevant competitors include [A Plus Academy's Longsight centre](https://www.aplusacademy.co.uk/longsight), which promotes a broad subject range and assessment-led entry, and [Sky High Tuition in Whalley Range](https://skyhightuition.co.uk/about-us-manchester-english-math-science-tuition/), which markets small-group, multi-subject support. Their public positioning was reviewed; teaching quality, actual fees and market share were not audited. MathsTutorHelp can distinguish itself through a named teacher and a clear six-student limit rather than adding a large catalogue of features.

### Economics and capacity

At full attendance, two groups of six at £20 generate **£240 gross per teaching Sunday**. If all seats are paid through £100 six-lesson blocks, the equivalent gross is **£200 per teaching Sunday**. These figures exclude holidays, vacancies, venue costs, preparation, taxes and other expenses. They demonstrate the capacity limit, not a revenue forecast.

For memberships, measure tutor-review, WhatsApp and live-lesson time per learner. Increasing subscriber count without measuring support time may reduce margin even when headline revenue grows.

Track enquiry source, response time, consultations, bookings, attendance, renewal and tutor minutes. A small spreadsheet or existing booking-system report is sufficient initially. Actual HAiBL charges, software subscriptions, venue costs, margins and customer acquisition costs were unavailable.

Do not add a custom dashboard, complex CRM, broad site search, new paid hosting or a chatbot without evidence of a problem they would solve. The static architecture keeps operating complexity relatively low.

## 8. Practical AI and automation

| Opportunity                       | Practical use                                                           | Control and commercial test                                                                                              |
| --------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Teacher-reviewed worksheet drafts | Produce questions, explanations and answer drafts from approved topics  | Check mathematical accuracy and exam relevance; measure preparation time saved. No student personal data needed.         |
| Draft enquiry replies             | Prepare responses from approved prices and policies                     | Human review; never invent availability or send automatically. Start with templates, which may be sufficient without AI. |
| Content consistency checks        | Flag disagreement between website prices, flyers and registration pages | Prefer deterministic checks for fixed facts. This can prevent the verified £16/£100 mismatch.                            |
| Student progress summaries        | Draft summaries only if there is a demonstrated administrative burden   | Assess data protection, provider terms and safeguarding first; keep tutor approval.                                      |

Do not introduce an unsupervised child-facing chatbot, automated high-stakes learning decisions or autonomous pricing/availability answers. No evidence of sufficient enquiry volume or business benefit was available. Prototype one low-risk workflow before committing to recurring AI spend.

## 9. Scorecard

Scores are professional judgements, not automated test scores. Security, performance and business scores are particularly provisional because private systems, field metrics and trading data were unavailable.

| Category           | Score /10 | Main issue                                                            | Recommendation                                                               |
| ------------------ | --------: | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Design             |       8.0 | Secondary pages use older, less consistent spacing and cards          | Extend the current design selectively.                                       |
| User experience    |       7.0 | Long course journey and mobile quick-contact ordering                 | Shorten decision paths and preserve selections.                              |
| Functionality      |       7.0 | External form inconsistencies, adult selection gap and gallery focus  | Fix the connected journey, not just page styling.                            |
| Performance        |       8.0 | Field and throttled measurements unavailable; large full-size poster  | Measure live CWV and optimise the actual bottlenecks.                        |
| Security           |       6.5 | Missing main-site hardening headers and unreviewed private systems    | Apply proportional hardening; audit HAiBL separately with authorised access. |
| SEO                |       7.5 | Good structure but inconsistent commercial content and no search data | Reconcile facts; use Search Console to guide consolidation.                  |
| Accessibility      |       6.5 | Gallery focus handling and no main-site skip link                     | Fix keyboard access and perform a full manual review.                        |
| Business potential |       8.0 | Strong local offer; real demand and margins not supplied              | Focus on class occupancy and measured support economics.                     |
| Scalability        |       7.0 | Tutor time and manual course fulfilment constrain growth              | Automate administration before expanding the catalogue.                      |
| Overall quality    |       7.3 | Solid platform with avoidable inconsistencies                         | Continue, simplify and improve conversion.                                   |

## 10. Prioritised action plan

Effort estimates are developer effort, not quotes or promised turnaround. External-system access, owner decisions, legal advice and artwork approval may add elapsed time. Tasks overlap and should not be summed mechanically.

| No. | Page/feature                     | Verified issue or evidence gap                                                            | Recommended solution                                                      | Priority            | Effort                                       |
| --- | -------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------- | -------------------------------------------- |
| 1   | Live GCSE form and gallery flyer | £16 block rate and grades 4–5 conflict with £100/six and group grades 3–5                 | Align the live form, image and site using the owner's approved facts      | Critical—commercial | 0.5–1.5 days, including HAiBL/artwork access |
| 2   | External online-course form      | Required school-only year-group field excludes adults; Part 2 lacks a clear course choice | Add appropriate choices or an explicit mapping                            | High                | 0.5–1 day in HAiBL                           |
| 3   | Course → enquiry                 | Selected course is not passed to the contact form                                         | Preserve course and plan in URL, UI and submitted message                 | High                | 0.5–1 day                                    |
| 4   | Gallery dialog                   | Focus remains behind the open modal                                                       | Initial focus, trap/inert background, restoration and keyboard tests      | High                | 0.5–1 day                                    |
| 5   | Terms                            | Missed-session/refund arrangements remain unspecified                                     | Obtain owner's exact policy; legal review; publish plain wording          | High                | 0.5–1 day after decisions                    |
| 6   | Public versus local release      | Latest font and page fixes are not deployed                                               | Review a concrete release diff, then deploy only after approval           | High                | 0.25–0.5 day                                 |
| 7   | Contact conversion               | Real enquiry arrival and downstream handling not verified                                 | Arrange one explicitly authorised end-to-end test and verify receipt      | High                | 0.25–0.5 day plus owner participation        |
| 8   | Course fulfilment/status         | Most courses are ready, but exceptions and activation timing are not specified            | Confirm readiness per course and explain access timing                    | High                | 0.5–1 day after owner input                  |
| 9   | Contact mobile layout            | WhatsApp/call cards appear after the form                                                 | Put quick-contact options first; keep optional student fields collapsed   | Medium              | 0.25–0.5 day                                 |
| 10  | Pricing                          | £99 option and Coding Club summary absent                                                 | Add concise entries with accurate interest-only status                    | Medium              | 0.25–0.5 day                                 |
| 11  | Privacy/policy revision history  | Old update dates; broad retention and basis wording                                       | Update actual revision dates and reconcile the operational policy         | Medium              | 0.5–1 day plus legal/processor review        |
| 12  | Main-site HTTP headers           | Several defence-in-depth headers absent; `_headers` not applied                           | Use supported host/edge controls; stage and test CSP carefully            | Medium              | 0.5–1.5 days                                 |
| 13  | Main-site keyboard entry         | No skip-to-content link in the checked content routes                                     | Add a visible-on-focus skip link and stable main target                   | Medium              | 0.25–0.5 day                                 |
| 14  | About/trust                      | Exact owner-supplied qualifications not shown; evidence held outside repository           | Add approved qualifications and maintain private consent/evidence records | Medium              | 0.25–0.5 day                                 |
| 15  | Seasonal/class content           | January joining information lacks a complete dated campaign/expiry approach               | Add a small approved update and remove it when stale                      | Medium              | 0.25–0.5 day                                 |
| 16  | Performance                      | Only cached lab sample available                                                          | Throttled live testing, Search Console CWV and targeted image work        | Medium              | 0.5–1 day                                    |
| 17  | CMS supply chain                 | Mutable CDN version; OAuth/editor setup not verified                                      | Pin a reviewed version; verify sign-in with an authorised editor          | Medium              | 0.25–0.75 day                                |
| 18  | SEO landing pages/blog           | Overlapping intent; two articles date from 2019                                           | Review usefulness and query data; update genuine content, preserve URLs   | Medium              | 1–2 days                                     |
| 19  | Course data                      | Per-course package-inclusion arrays are not rendered                                      | Consolidate or use deliberately; remove only confirmed dead data          | Low                 | 0.25 day                                     |
| 20  | AI/automation                    | Business benefit has not been measured                                                    | Trial teacher-reviewed drafts and fact-consistency checks only            | Low                 | 0.5–1 day for a limited pilot                |

No critical security vulnerability was verified. The Critical rating above concerns an active commercial discrepancy.

## 11. Final recommendations and roadmap

### Five strongest features

1. Specific, understandable local GCSE offer with an explicit group-size limit.
2. Detailed Foundation/Higher programmes and working PDF downloads.
3. Clear separation of live hourly tuition and membership tiers on the online page.
4. Lightweight static architecture, central facts and passing automated code checks.
5. Working contact fallbacks, named tutor, policy pages and a real Google-profile link.

### Five most important weaknesses

1. Prices and Foundation eligibility change between the site, flyer and external registration form.
2. Course selection is lost in the enquiry handoff; adult learners lack an appropriate external year-group option.
3. Terms do not explain the practical cancellation/refund arrangements parents need before paying.
4. Gallery keyboard focus is broken, and the main site lacks a skip link.
5. Conversion, delivery and unit-economics evidence is missing; visual work has been easier to verify than the full customer journey.

### Retain, simplify and introduce

- **Retain:** Astro, current brand, named tutor, short GCSE comparison, full programmes, hourly rates, course tiers, WhatsApp, calendar, useful articles and external portal.
- **Remove or replace after approval:** superseded flyer claims, unused course data, unnecessary duplicate decision panels and stale campaign copy. Keep redirect URLs intact. Do not discard old articles solely because of their date.
- **Introduce:** consistent booking facts, course-aware enquiries, adult-friendly options, accessible gallery focus, explicit policy/fulfilment explanations and a minimal conversion log.

### Roadmap

1. **Phase 1—customer trust and booking correctness:** items 1–8. Approximately 3–5 developer days, with external access and owner decisions potentially extending elapsed time.
2. **Phase 2—clarity, accessibility and privacy:** items 9–15 and CMS review. Approximately 3–5 developer days, with legal review separate.
3. **Phase 3—measured growth:** performance/search review, content prioritisation, occupancy tracking and a small automation trial. Approximately 2–4 developer days, then monthly review of actual results.

A reasonable initial technical programme is **8–14 developer days**, subject to scope and access. This excludes new course production, private HAiBL/database work, legal fees and any paid marketing. Start with Phase 1 rather than commissioning the entire roadmap immediately.

**Business viability:** promising as a focused local teaching business with supporting online products; not established as a scalable software platform. Profitability depends on demand, occupancy, venue costs, retention and tutor time, none of which can be determined from the website alone. Continue with the existing platform and improve the verified customer journey before expanding.

## Evidence files

- `.astro/site-crawl.json`: local content, metadata, schema and link inventory.
- `.astro/site-live-status.json`: public URL response inventory.
- `.astro/site-link-audit.json`: local reference checks and form field inventory.
- `.astro/ui-audit-*-*.json`: 141 viewport checks.
- `.astro/audit-live-group-form.png`: live external form with conflicting booking wording.
- `.astro/audit-contact-mobile.png`, `.astro/audit-online-mobile.png`, `.astro/audit-pricing-mobile.png`: representative visual evidence.

Only audit artefacts and this report were created. No website/source changes were made or published during the audit.

## Appendix: complete route inventory

The following inventory distinguishes indexable content, secondary archives, redirects, CMS and the error page. Purpose labels describe the existing routes; they do not confirm that every marketed course is ready for delivery.

| Route                                            | Type              | Purpose                                                                           |
| ------------------------------------------------ | ----------------- | --------------------------------------------------------------------------------- |
| `/`                                              | Indexable content | Tutor introduction and service selection                                          |
| `/404.html`                                      | Error document    | Not-found page                                                                    |
| `/a-level-maths/`                                | Indexable content | Online course landing page: A-Level Maths Online Tuition                          |
| `/about/`                                        | Indexable content | Tutor background and trust                                                        |
| `/admin/`                                        | CMS               | Public Decap GitHub login; local directory URL differs                            |
| `/blog/`                                         | Indexable content | Parent/student advice index                                                       |
| `/blog/5-expert-tips-for-maths-revision/`        | Indexable content | Advice article: How to Revise for GCSE Maths at Home                              |
| `/blog/5-ways-to-improve-your-gcse-maths-grade/` | Indexable content | Advice article: 5 Ways to Improve Your GCSE Maths Grade                           |
| `/blog/disappointing-gcse-maths-mock-result/`    | Indexable content | Advice article: What to Do After a Disappointing GCSE Maths Mock                  |
| `/blog/finding-a-maths-tutor-in-manchester/`     | Indexable content | Advice article: Finding a Maths Tutor in Manchester                               |
| `/blog/foundation-or-higher-gcse-maths/`         | Indexable content | Advice article: Foundation or Higher GCSE Maths: Which Tier?                      |
| `/blog/how-parents-can-support-maths-revision/`  | Indexable content | Advice article: How Parents Can Support Maths Revision                            |
| `/blog/new-gcse-maths-curriculum-changes/`       | Indexable content | Advice article: GCSE Maths: Problem Solving and Clear Working                     |
| `/blog/page/2/`                                  | Noindex archive   | Second advice-index page                                                          |
| `/blog/tag/exams/`                               | Noindex archive   | Articles filtered by Exams                                                        |
| `/blog/tag/gcse-maths/`                          | Noindex archive   | Articles filtered by GCSE Maths                                                   |
| `/blog/tag/manchester/`                          | Noindex archive   | Articles filtered by Manchester                                                   |
| `/blog/tag/maths-tuition/`                       | Noindex archive   | Articles filtered by Maths Tuition                                                |
| `/blog/tag/online-tuition/`                      | Noindex archive   | Articles filtered by Online Tuition                                               |
| `/blog/tag/parents/`                             | Noindex archive   | Articles filtered by Parents                                                      |
| `/blog/tag/revision/`                            | Noindex archive   | Articles filtered by Revision                                                     |
| `/blog/the-benefits-of-online-maths-tutoring/`   | Indexable content | Advice article: The Benefits of Online Maths Tutoring                             |
| `/coding-problem-solving-part-2/`                | Indexable content | Online course landing page: Programming and Problem Solving Part 2 Online Lessons |
| `/coding-problem-solving/`                       | Indexable content | Online course landing page: Three-Level Python Course Pathway Online              |
| `/computer-science/`                             | Indexable content | GCSE Computer Science tutoring and Coding Club interest                           |
| `/contact/`                                      | Indexable content | General enquiry and contact options                                               |
| `/functional-skills-maths/`                      | Indexable content | Online course landing page: Functional Skills Maths Online Tuition                |
| `/gallery/`                                      | Indexable content | Photos, artwork and image viewer                                                  |
| `/gcse-classes/`                                 | Indexable content | Compare Foundation and Higher groups                                              |
| `/gcse-foundation-maths-classes-manchester/`     | Indexable content | Foundation class, schedule and programme PDF                                      |
| `/gcse-foundation-maths-tutoring-club-2025/`     | Redirect          | Legacy URL to /gcse-foundation-maths-classes-manchester/                          |
| `/gcse-foundation-maths/`                        | Indexable content | Online course landing page: GCSE Foundation Maths Online Tuition                  |
| `/gcse-higher-maths/`                            | Indexable content | Online course landing page: GCSE Higher Maths Online Tuition                      |
| `/gcse-maths-tutor-manchester/`                  | Indexable content | Manchester GCSE tuition landing page                                              |
| `/gcse-revision-class-higher-manchester/`        | Indexable content | Higher class, schedule and programme PDF                                          |
| `/igcse-maths/`                                  | Indexable content | Online course landing page: IGCSE Maths Online Tuition                            |
| `/ks3-maths/`                                    | Indexable content | Online course landing page: KS3 Maths Online Tuition                              |
| `/manchester-coding-club/`                       | Redirect          | Legacy URL to /computer-science/                                                  |
| `/manchestersummercodingclub/`                   | Redirect          | Legacy URL to /computer-science/                                                  |
| `/maths-challenge-problem-solving-club/`         | Indexable content | Online course landing page: Maths Challenge & Problem-Solving Club Online         |
| `/maths-level/`                                  | Indexable content | Support by qualification/level                                                    |
| `/maths-tuition/`                                | Indexable content | Live online and in-person one-to-one tuition                                      |
| `/maths-tutor-levenshulme/`                      | Indexable content | Levenshulme local tuition landing page                                            |
| `/online-group-classes/`                         | Indexable content | Interest in separate live online GCSE groups                                      |
| `/online-tuition/`                               | Indexable content | Membership plans, course catalogue and one-off access                             |
| `/online-tuitions/`                              | Redirect          | Legacy URL to /online-tuition/                                                    |
| `/pricing/`                                      | Indexable content | Hourly/group and monthly-plan price summary                                       |
| `/privacy/`                                      | Indexable content | Personal-data and privacy information                                             |
| `/resources/`                                    | Indexable content | External revision resources                                                       |
| `/safeguarding/`                                 | Indexable content | Safeguarding commitments and contact routes                                       |
| `/terms/`                                        | Indexable content | Booking, payment and service terms                                                |
| `/work-with-mth/`                                | Indexable content | Tutor/helper/volunteer recruitment enquiries                                      |
| `/year-6-maths/`                                 | Indexable content | Online course landing page: Year 6 / Transition Maths Online Course               |
