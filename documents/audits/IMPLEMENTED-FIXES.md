# Audit fixes and remaining work

Updated: 29 December 2026. Changes are local and have not been deployed.

## Implemented

- Online courses are marked **Coming soon** on the homepage, course hub, individual course pages, pricing and course enquiry form. Live one-to-one tuition remains available at the existing rates.
- Removed immediate-unlock wording and unavailable course price offers from JSON-LD. Visible course prices are unchanged.
- Course enquiry links preserve the selected course and plan. The contact form includes the readable course name in the enquiry message and supports Adult learner/Other year groups.
- GCSE group enquiries and specialist online-course enquiries use the existing local contact form, avoiding the inconsistent external forms. Existing public page URLs and old image-file URLs are preserved.
- WhatsApp/call/consultation cards now appear before the contact form on mobile.
- Gallery uses a native dialog, initial focus, keyboard focus containment, Escape handling and focus restoration. Full-size views use generated WebP images.
- Removed four old GCSE promotional posters from the current gallery display. Some showed outdated prices, grade ranges, group sizes or class offers. Original files are retained.
- Added a keyboard skip-to-content link to pages using the shared page layout.
- Pricing now includes £99 one-year access and Coding Club's £100/six-session, interest-only status. Group-class links lead to the comparison page.
- Added the qualifications supplied by the owner to About and matching Person structured data. No examiner claim was added.
- Added a browser referrer policy. Pinned the existing Decap CMS bundle to version 3.20.0, with a SHA-384 integrity attribute and cross-origin loading.
- Updated Terms/Privacy revision dates; Privacy explains the existing browser colour-preference storage. No refund, cancellation, retention or legal-basis rules were invented.
- Removed unused per-course package-inclusion arrays and fixed contact-request timeout cleanup.

## Still needs external access or owner input

1. **HAiBL group form:** replace £16-per-lesson advance booking wording with the approved £100 for six lessons. Group Foundation is grades 3–5. The website now bypasses this form, but its external URL can still be reached directly.
2. **HAiBL online form:** add Adult/Other and a clear Programming Part 2 selection; reflect Coming soon and the one-year access duration. Local enquiries already support these selections.
3. **Real delivery:** perform a separately authorised test and confirm the enquiry is received. Browser checks use mocks and do not prove email delivery.
4. **Policies:** owner must confirm missed-session, transfer and refund rules and actual retention practices before further legal wording changes.
5. **Response headers:** GitHub Pages does not apply `public/_headers`. CSP, frame protection, `nosniff` and permissions headers require supported hosting/edge configuration and testing. The meta referrer policy is implemented locally; it does not supply those other headers.
6. **Authenticated services:** dashboard permissions, payment processing, backups, MFA and CMS OAuth still require authorised access. No accounts or appointments were created.
7. **Release:** review the local changes and approve deployment separately. Nothing has been published.

The original audit report remains a historical record of findings before these fixes.

## Files changed in this pass

| Files                                                                                                                                                                              | Change                                                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/layouts/PageLayout.astro`, `src/components/common/CommonMeta.astro`                                                                                                           | Skip link, focus target and referrer policy                                                |
| `src/components/widgets/Gallery.astro`, `src/data/gallery.ts`                                                                                                                      | Accessible modal, WebP full views and removal of obsolete poster entries                   |
| `src/utils/onlineCourses.ts`, `src/pages/[onlineCourse].astro`, `src/components/widgets/MembershipComparison.astro`                                                                | Coming-soon status, course/plan context and removal of unused data/available-course offers |
| `src/pages/contact.astro`                                                                                                                                                          | Mobile contact ordering, course selector, adult-friendly local route and timeout cleanup   |
| `src/pages/gcse-classes.astro`, `src/pages/gcse-foundation-maths-classes-manchester.astro`, `src/pages/gcse-revision-class-higher-manchester.astro`, `src/utils/educationEvent.ts` | Correct local enquiry routes and absolute booking URLs in event data                       |
| `src/pages/index.astro`, `src/pages/online-tuition.astro`, `src/pages/pricing.astro`                                                                                               | Course status and complete, unchanged price information                                    |
| `src/pages/about.astro`                                                                                                                                                            | Supplied qualifications and matching Person data                                           |
| `src/pages/terms.md`, `src/pages/privacy.md`                                                                                                                                       | Revision dates and explanation of existing colour-preference storage                       |
| `public/admin/index.html`                                                                                                                                                          | Pinned CMS script and integrity protection                                                 |

## Verification

- Full Astro, ESLint and Prettier checks passed.
- Build passed; no deployment performed.
- 53-route post-fix crawl found no broken local references or JSON-LD parse errors.
- 66 responsive checks passed: 11 affected page/template examples, two themes and three viewport widths.
- Course/plan selection and Adult learner were preserved in a mocked successful enquiry payload. No real enquiry was sent.
- Gallery initial focus, Shift+Tab/Tab wrapping, Escape and focus restoration passed.
- Skip-link keyboard focus and main-content navigation passed.
- Pinned CMS script loaded successfully with its integrity attribute.
