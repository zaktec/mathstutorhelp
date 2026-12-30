# One enquiry form for MathsTutorHelp

30 December 2026. Local changes only; nothing deployed.

## MathsTutorHelp files changed

| File                                                    | Reason                                                                                                                        |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/contact.astro`                               | Removed specialist forms and hosted-form links; added linked phone/WhatsApp fallbacks and accessible coding/postcode prompts. |
| `src/utils/siteDetails.ts`                              | Sent shared enquiry links to the main form with the correct option selected.                                                  |
| `src/pages/index.astro`                                 | Selected Coding Club or General question for the relevant buttons.                                                            |
| `src/pages/computer-science.astro`                      | Kept Coding Club enquiries separate from the general question button.                                                         |
| `src/pages/gcse-classes.astro`                          | Selected Foundation and Higher from their respective class boxes.                                                             |
| `src/pages/gcse-maths-tutor-manchester.astro`           | Selected one-to-one tuition or a general question as appropriate.                                                             |
| `src/pages/gcse-revision-class-higher-manchester.astro` | Selected one-to-one tuition from its dedicated button; general contact selects General question.                              |
| `src/pages/pricing.astro`                               | Selected one-to-one tuition and the online/in-person format from the rate cards.                                              |
| `src/pages/about.astro`                                 | Sent general enquiries to the main form.                                                                                      |
| `src/pages/maths-level.astro`                           | Selected one-to-one maths tuition for support enquiries.                                                                      |
| `src/pages/maths-tutor-levenshulme.astro`               | Selected General question for general contact buttons.                                                                        |
| `src/pages/work-with-mth.astro`                         | Selected General question for general contact buttons.                                                                        |
| `src/pages/gallery.astro`                               | Selected General question for its contact button.                                                                             |
| `src/pages/online-tuition.astro`                        | Sent the online group enquiry link directly to the existing group maths enquiry option.                                       |
| `src/pages/blog/[slug].astro`                           | Sent the support button on all eight articles to the main form.                                                               |
| `documents/branding.md`                                 | Replaced the outdated hosted registration link in the reference guide.                                                        |
| This report                                             | Recorded changes, checks and release considerations.                                                                          |

The form action, fetch endpoint, processing, spam controls, consent text, internal `bronze`/`silver` values and Student login URL are unchanged. Existing page URLs, prices and styling are preserved. Ordinary navigation and links for browsing classes/courses remain navigation links.

## Separate HAiBL change

| File                                             | Reason                                                                                                                                              |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `next.config.js`                                 | Added temporary redirects for `/onboarding/one-to-one` and `/onboarding/group-classes-computer`, selecting one-to-one and Coding Club respectively. |
| `tests/mathstutorhelp-enquiry-redirects.test.ts` | Checked destinations, temporary behaviour and preservation of other onboarding routes.                                                              |
| `PROGRESS.md`                                    | Recorded the local change and validation status for handover.                                                                                       |
| `TASKS.md`                                       | Recorded completion and the release order.                                                                                                          |
| `docs/CHANGELOG.md`                              | Added the dated change history.                                                                                                                     |

The hosted contact page, forms' source components, API, records, database tables and shared code are retained. No deployment or database write was performed.

## Verified checks

- MathsTutorHelp production build passed (49 pages). Astro, ESLint and Prettier checks passed; final fallback formatting was checked separately.
- Scanned 53 generated HTML files and 1,546 internal links: no missing pages or anchors, no visible hosted onboarding links.
- Loaded all 48 unique enquiry URLs in the browser: every enquiry, course, plan and format preselection matched its URL.
- Mocked form tests passed: required fields, invalid email, unchecked consent, server error, retained values, re-enabled submit button, retry and success. No real enquiries were sent.
- Both prompts appeared only for their intended options. The prompt is a polite live region associated with the message field.
- With JavaScript disabled in a test frame, the fallback remained visible with working WhatsApp/telephone destinations and disabled form fields.
- Mobile (375px) and desktop (1440px), light and dark mode: no horizontal overflow; existing layout retained. Representative mobile/light and desktop/dark screenshots inspected.
- Source/reference search for `hai-bl.com/onboarding` found only the main form's action setting in `src/utils/siteDetails.ts`.
- HAiBL focused redirect tests: 2 passed. Typecheck and lint passed. Documentation links: 0 broken.
- HAiBL full guarded test rerun: 1,850 passed, 0 failed, 6 database integration tests skipped (1,856 total). No disposable integration database was configured; no live database was used for this task.
- HAiBL isolated production build passed. Its compiled route configuration contains exactly the two new temporary 307 redirects.
- Local production HTTP checks passed: both old paths returned 307 with the correct enquiry selected, including when the source query supplied a conflicting enquiry. Hosted `/onboarding/contact` returned 200. Redirects were not followed and no form was submitted; the temporary test server was stopped.

## Limits and release considerations

- Production enquiry delivery and database storage were deliberately not exercised. Tests used local mocks and HAiBL's guarded suite.
- No screen-reader application was used; accessible status/description markup and conditional messages were checked in the browser.
- Publish the MathsTutorHelp update before enabling HAiBL's redirects, so visitors reach the updated form.
- The redirects affect all visitors to those two exact HAiBL paths. `/onboarding/contact`, other onboarding pages and Student login are retained.
- During isolated-build setup, pnpm unexpectedly refreshed HAiBL's installed dependencies through the shared dependency directory. Package manifests and the lockfile were unchanged. The interrupted test run was rerun after that refresh. If the owner's development server reports stale-module errors, restart it manually.

Suggested HAiBL commit message: `Redirect retired MathsTutorHelp enquiry forms`

What this confirms: using URL options lets one form handle the enquiry types while preserving existing plan identifiers and the HAiBL submission service.
