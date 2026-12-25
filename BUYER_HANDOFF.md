# Life Fix AI Buyer Handoff

## Asset summary

Life Fix AI turns everyday problems into structured next steps using category-based, deterministic rules.

- Live demo: https://life-fix-ai.onrender.com
- Source repository: https://github.com/bennett2oakley-hue/Life-Fix-AI
- Stack: React 19, TypeScript, Vite, Bun, browser localStorage
- Local development: `bun install --frozen-lockfile`, then `bun run dev`
- Tests: `bun run test`
- Production build: `bun run build`

## Included functionality

- Responsive problem-intake interface.
- Categories for home/repairs, money/bills, work/jobs, technology, travel, relationships, organization, and other.
- Rule-based step generation and basic safety routing.
- Browser-local saved history, with malformed data validation and a 50-item limit.
- Individual deletion and clear-history controls.
- Copy and text-file download actions with user feedback.
- Input length cap and storage failure messaging.
- GitHub Actions unit-test, build, and sale-package workflows.
- Custom branding, source, and buyer documentation.

## Verified quality

- Current web verification: [GitHub Actions run 51723232849](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/51722101821) passed Bun frozen-lock installation, TypeScript, ESLint, 12 unit tests, and Vite production build.
- Current native mobile verification: [GitHub Actions run 51723232807](https://github.com/bennett2oakley-hue/Life-Fix-AI/actions/runs/51721946191) passed locked npm installation, Expo SDK/config checks, native project prebuild, TypeScript, 16 Jest tests, and npm audit (zero vulnerabilities).
- The older public demo smoke test on 2026-11-26 is historical evidence only. It does not verify the latest working branch or prove that the live Render deployment has been updated.

## Known limits to disclose

Despite the product name, the current app does not call a generative AI model or remote AI API. It generates guidance from deterministic rules in the client. History is stored in the user's browser, not synced to a server. There is no account system, server-side storage, subscription billing, or production analytics in the current build. Safety keyword matching is not a substitute for emergency services or professional advice.

## Transfer checklist

1. Transfer repository ownership or provide a source archive at closing.
2. Recreate hosting under buyer-owned credentials or transfer the service where supported.
3. Run `bun install --frozen-lockfile`, `bun test`, and `bun run build`.
4. Test each category with harmless fictional examples.
5. Verify history save/delete/clear, clipboard copy, and text download.
6. Test safety routing using non-graphic sample phrases.
7. Review privacy, terms, and disclaimers before commercial use.
8. Re-run the public demo smoke test after deployment.

## Sale representation

Market as a pre-revenue, client-side problem-solving MVP / software asset. Do not claim a connected AI model, validated professional advice, cloud-synced history, paying customers, revenue, or profitability unless separately implemented and independently verified.
## Native mobile status — working branch

The `work/mobile-app-foundation` branch now includes a native Expo/React Native intake flow, deterministic plan generation, conservative keyword-based urgent-risk routing, and device-local saved fixes with validation, reopen, delete, and clear controls. These are not generative-AI features.

Still incomplete and not sale-ready as a finished native product:

- No AI provider integration or bring-your-own-key setup.
- No photo assistance, camera, or voice features.
- No accounts, Supabase, or cloud synchronization.
- No verified signed Android/iOS binaries or physical-device acceptance matrix.
- No clean buyer-environment transfer rehearsal for the mobile project.
- No custom app icon/splash assets, store metadata, or published mobile privacy/terms documents.

Do not merge this working branch into `main` or claim mobile production readiness until its CI, dependency security audit, Android/iOS builds, device QA, privacy review, and handoff rehearsal have passed.
