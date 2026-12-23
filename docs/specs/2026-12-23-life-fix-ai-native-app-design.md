# Life Fix AI Native Application — Product and Architecture Design

**Status:** Proposed design for owner review  
**Date:** 2026-12-23  
**Repository:** `bennett2oakley-hue/Life-Fix-AI`  
**Working branch:** `work/mobile-app-foundation`

## 1. Product objective

Turn Life Fix AI from a client-side rule-based web MVP with a WebView mobile wrapper into a transferable, cross-platform product with a real native mobile experience and a responsive web experience.

The product helps people work through everyday problems using clear, practical, step-by-step guidance. It is an everyday personal problem-solving toolbox, not a replacement for emergency services or qualified professionals.

The release must be demonstrable, testable, maintainable, and transferable to a buyer without requiring the seller's personal accounts or credentials.

## 2. Product scope

### Version 1 release scope

- Native-feeling Android and iOS application built with Expo and React Native.
- Existing responsive web application retained and maintained.
- Dashboard and problem intake with clear categories.
- Actual AI-assisted conversation and structured step-by-step plans.
- Configurable AI provider integration using a user-supplied API key; keys must not be committed to source control or exposed in client logs.
- Local secure credential storage on supported mobile platforms.
- Photo Fix: capture/select an image and submit it for AI-assisted interpretation, with clear limits and safety messaging.
- Emergency Fix Mode: conservative safety routing, urgent-resource shortcuts, and clear instruction to contact local emergency services when appropriate.
- Saved conversations/fixes and user settings.
- Supabase authentication and optional cloud persistence, designed so the app remains usable for appropriate local-only functions if cloud services are unavailable.
- Voice input and spoken responses only if they can be implemented and tested with the chosen free/standard platform capabilities; do not promise this as complete until verified.
- Accessible, phone-first interface with the established sophisticated, modern-boho brand direction.
- Buyer documentation, setup scripts, database SQL, environment-variable template, QA evidence, and transfer checklist.

### Deferred roadmap

- Family accounts and shared spaces.
- Community posts, ratings, reputation, and referrals.
- Full Life Skills Academy content library and creator/admin tooling.
- Subscription billing, premium plans, and entitlement enforcement.
- Advanced long-term AI memory and personalization.
- Partner offers, affiliate recommendations, and digital course marketplace.

Deferred features must be represented honestly in the roadmap, not as completed functionality. Monetization can be added later once the core product and buyer economics justify it.

## 3. Architecture

### Mobile client

- Expo + React Native + TypeScript.
- Replace the current WebView wrapper with native screens and navigation.
- Use standard Expo-compatible libraries where possible.
- Use Expo SecureStore for user-provided credentials where supported.
- Keep platform-specific capabilities behind small, testable service interfaces.
- Do not require paid EAS services or other paid services for local development and verification. Store distribution may require developer accounts and fees, which must be separately approved.

### Web client

- Preserve the existing React + TypeScript + Vite application.
- Reuse shared domain logic and types where practical, without coupling web UI code to native UI.
- Keep the current working web release available while the native app is developed.

### AI provider boundary

- Define a provider interface so the application can support a selected compatible AI provider without coupling product logic to one vendor.
- The initial no-paid-API approach is bring-your-own-key, with clear provider setup instructions and user-visible usage/availability information.
- Never place secret provider keys in a public repository, static web bundle, app constants, logs, or analytics.
- A mobile key stored in SecureStore is still a user credential and must only be used for that user's requests; it is not a substitute for a server-side secret in a shared commercial service.
- For web use, do not persist provider secrets in localStorage. Prefer session-scoped entry or a buyer-configured secure backend/proxy. Do not claim server-side key protection unless a backend has actually been implemented and tested.
- Treat provider output as untrusted content. Validate response shape, handle timeouts/rate limits, and provide a safe fallback when AI is unavailable.

### Supabase boundary

- Supabase Free Tier is the target for development and optional cloud features, subject to its current limits.
- Use a single, version-controlled SQL setup/migration path.
- Enforce Row Level Security for all user-owned records.
- Store only the minimum user data required.
- Keep local-only functionality available where feasible.
- No paid Supabase services, upgrades, or usage commitments without explicit owner approval.

## 4. Core user flows

1. **Start a fix:** user selects a category, describes the issue, and receives a structured plan.
2. **Continue with AI:** user asks follow-up questions and receives context-aware responses.
3. **Photo Fix:** user grants camera/photo permission, selects or captures an image, reviews it, and requests assistance.
4. **Emergency Fix:** high-risk wording triggers conservative safety messaging and appropriate urgent-resource direction rather than ordinary DIY instructions.
5. **Save and revisit:** user saves a fix locally and, when signed in and cloud sync is enabled, can sync it to their account.
6. **Configure AI:** user chooses a supported provider, supplies their own key, tests the connection, and can replace or remove the key.
7. **Buyer setup:** a new owner can configure environment values, run database SQL, install dependencies, test, build, and deploy without access to the seller's personal accounts.

## 5. Safety, privacy, and reliability

- Do not present the app as a medical, legal, financial, emergency, or licensed-professional service.
- Emergency routing must be conservative and must not delay emergency contact.
- Photo analysis must clearly communicate uncertainty; do not claim definitive identification of hazards, damage, illness, or safety conditions.
- Request camera, microphone, and photo permissions only when needed and explain why.
- Provide user controls to delete local history and cloud records.
- Do not log raw personal problem descriptions, photos, or API keys.
- Handle missing network, unavailable AI provider, invalid keys, rate limits, malformed AI responses, and storage failures with understandable messages.
- Apply input limits and validate all data at trust boundaries.

## 6. Testing and acceptance

The release is not complete until the following evidence exists:

- Automated unit tests for problem routing, safety rules, AI-provider adapters, storage, and validation.
- TypeScript checks and production builds for web and mobile.
- Mobile navigation, permissions, keyboard, safe areas, accessibility, offline/error states, and app-resume behavior tested on representative Android and iOS devices or simulators.
- AI happy-path, invalid-key, timeout, rate-limit, malformed-response, and unavailable-provider tests.
- Photo permission, image selection, upload/request failure, and image-size tests.
- Supabase RLS and cross-account isolation tests before cloud sync is represented as production-ready.
- Local save/delete/restore and cloud sync round-trip tests.
- No secrets or private customer data in repository history or build artifacts.
- Buyer setup performed from a clean environment using only the handoff documentation.
- CI evidence and a current QA report attached to the release.

## 7. Buyer transfer and sale readiness

The deliverable must include:

- Source repositories and a clean release tag.
- Mobile and web build instructions.
- Supabase schema/migration SQL and setup guide.
- Environment-variable template with no real credentials.
- AI-provider configuration and security documentation.
- Test commands, CI results, and QA report.
- Deployment and rollback instructions.
- Asset/license inventory and third-party dependency notices.
- Data export/deletion and migration notes.
- Buyer handoff checklist, including ownership transfer for hosting, domains, app-store listings, and payment services where applicable.

No personal account password, private API key, signing key, or payment credential is to be handed over in plaintext. Buyer-owned accounts and credentials should be configured during transfer.

## 8. Explicit non-goals for this release

- No unlimited free AI promise.
- No claim of proprietary foundation-model ownership.
- No medical/legal/financial diagnosis or professional advice.
- No unverified subscription or revenue claims.
- No paid service activation without explicit owner approval.
- No deletion or destructive rewrite of the existing web application.
- No direct production deployment until the owner approves the release and the required checks pass.

## 9. Delivery sequence

1. Establish native app foundation and shared domain contracts.
2. Build dashboard, navigation, settings, and local persistence.
3. Implement AI provider abstraction and safe structured responses.
4. Implement Photo Fix and Emergency Fix flows.
5. Integrate Supabase authentication and optional cloud persistence with RLS.
6. Add voice capability if it passes cost, platform, and reliability checks.
7. Complete automated and device QA.
8. Produce buyer handoff materials and verify a clean transfer rehearsal.
9. Prepare separate sale listing evidence and honest feature/limitation disclosures.

Each stage is developed on a working branch. The existing default branch and currently deployed web version remain unchanged until the owner approves a tested merge/release.
