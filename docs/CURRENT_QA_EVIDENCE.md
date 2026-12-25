# Current QA Evidence — Life Fix AI

**Evidence date:** 2026-11-26  
**Source commit:** `74f6e763c021ca9a6599cff99620c2cdf9d5dd6f`

## Automated source verification

GitHub Actions run [45826126815](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/45826126815) completed successfully.

- Bun dependency installation: passed.
- Built-in unit tests: passed (7 tests).
- Vite production build: passed.
- Sale-package workflow: passed in run [45826126111](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/45826126111).

The unit tests cover urgent safety routing, money-problem routing, technology category routing, input length limits, malformed saved-history handling, valid history persistence/restoration, and unavailable browser storage.

## Public demo verification — 2026-11-26

A second read-only browser verification loaded the current deployed site at https://life-fix-ai.onrender.com and exercised the current workflows:

- Homepage loaded and displayed category selection and problem entry.
- A fictional sink problem under Home & Repairs generated a result.
- My fixes displayed the saved item; reopening it restored the same result.
- Deleting the item returned the history to its empty state.
- Save plan to device downloaded `life-fix-plan.txt` (710 bytes).
- Copy plan button completed without a runtime error, but clipboard contents could not be independently verified because browser clipboard-read permission was unavailable.
- At a 390px mobile viewport, there was no horizontal overflow.
- No console errors, JavaScript exceptions, page errors, or unhandled promise rejections were observed.
- Temporary test data was deleted and browser storage was cleared at the end.

The deployed hashed bundle contained the tested feature implementations. The hosting page did not expose a commit or build identifier, so exact CI-to-deployment commit identity remains unverified.

## Changes verified in source

- Extracted problem-routing and browser-history code into a testable module.
- Added defensive validation when reading browser-local history; malformed records are ignored instead of being rendered.
- Capped submitted problem text at 2,000 characters.
- Added a visible character count and storage-failure notice.
- Added clipboard success/failure feedback.
- Corrected copied plan line breaks.
- Delayed object-URL revocation to avoid interrupting text-file downloads.
- Added an automated test command to CI and made tests run before the production build.

## Current product limits

- The problem-solving engine is deterministic rule-based guidance, not connected generative AI.
- User history is stored only in the current browser's local storage.
- No user accounts, cloud synchronization, server-side database, or subscription billing are implemented in this web release.
- No live payment flow or monetization has been verified.
- The app is not a substitute for emergency services or qualified professional advice.
- Mobile behavior has responsive CSS but has not yet been independently tested across a representative physical-device matrix.

## Release status

**Source tests and production build pass.** The current product remains a pre-revenue client-side MVP / software asset. Do not claim live generative AI, subscriptions, revenue, customers, or cloud persistence. Re-test the deployed site after the next hosting deployment.
## Current working-branch verification

**Verified commit:** `8ab4dd6e0381611d3c623f9d88f4fde9b133bd66` on `work/mobile-app-foundation`.

### Web CI

GitHub Actions [run 51723232849](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/51721261781) completed successfully on the verified commit:

- Bun dependency installation: passed.
- Web TypeScript check: passed.
- ESLint semantic lint: passed.
- Web unit tests: passed (12 tests).
- Vite production build: passed.

### Native mobile CI

GitHub Actions [run 51723232807](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/51721261877) completed successfully on the same verified commit:

- Locked npm installation (`npm ci` using committed `mobile/package-lock.json`): passed.
- Expo SDK compatibility check: passed.
- Expo public configuration: passed.
- Expo native project prebuild: passed.
- Mobile TypeScript check: passed.
- Jest: 3 suites and 16 tests passed.
- npm dependency audit: 0 vulnerabilities reported (0 low, moderate, high, or critical).

### Verified mobile functionality

- Native problem intake and category selection.
- Deterministic step-by-step plan generation.
- Urgent-risk phrase routing and emergency-services notice.
- Local-only saved fixes with validation, reopen, individual delete, and confirmed clear-all.
- Device-storage failure feedback and input length limits.

### Release limitations still open

- The plan engine is rule-based; no generative AI provider or bring-your-own-key setup is implemented.
- Photo/camera assistance and voice features are not implemented.
- No user accounts, Supabase, cloud synchronization, or live billing are implemented.
- CI prebuild is not the same as compiling, signing, installing, or physically testing Android and iOS binaries.
- No representative physical-device QA or buyer-environment transfer rehearsal has been completed.
- No custom mobile app icon/splash package, store metadata, or published mobile privacy/terms documents are included.
- The working branch has not been merged into `main` or deployed to the public web demo.

**Status:** Web CI passes on the verified web commit; mobile CI passes on the current mobile source/configuration. Web and mobile checks both pass; no high/critical or any npm dependency vulnerabilities were reported. The native mobile product is still an unfinished pre-release build, not a buyer-ready or store-ready AI product. The root web dependency tree was reduced to active React/Vite tooling, Vite was upgraded to a patched release, and the updated Bun lockfile is verified with frozen installs. Both web and mobile dependency audits report zero vulnerabilities.
