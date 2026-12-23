# Life Fix AI Native Foundation and AI Assistant Implementation Plan

> **For agentic workers:** Use the host's available task-by-task implementation workflow. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current mobile WebView shell with a genuine Expo/React Native Life Fix AI app that supports local-first fixes and a user-configured Gemini AI assistant without embedding paid services or seller credentials.

**Architecture:** Keep the existing web app and deterministic fix engine intact. Build a native mobile client in `mobile/` with separate UI, local persistence, secure user-key storage, and an isolated AI provider adapter. Use Gemini's HTTPS API directly with the user's own key; keep provider-specific request/response handling behind an interface so a buyer can change providers later.

**Tech Stack:** Expo SDK 57, React Native 0.86, React 19, TypeScript, Expo SecureStore, AsyncStorage, native Fetch, Jest with jest-expo, existing Bun-based web tests and Vite build.

## Global Constraints

- Preserve the existing responsive web app and its production URL.
- Replace the current mobile WebView shell; the native app must not depend on loading the hosted web app to render its main screens.
- Do not introduce paid APIs, paid plugins, paid hosting, paid build services, or paid subscriptions without explicit owner approval.
- AI is bring-your-own-key. The user supplies their own Gemini API key. Never embed a provider key in source, build configuration, repository history, logs, or analytics.
- Store the mobile API key using Expo SecureStore. Explain that client-side keys are user credentials and can be extracted from a compromised device; this is not a shared server-side secret.
- Keep local fix history available without sign-in or network access. Cloud sync is not part of this plan.
- Do not claim that Gemini's free tier, quotas, or availability are guaranteed; users are subject to provider terms and limits.
- Treat model output as untrusted. Validate response structure, render as text, and apply conservative safety routing before displaying guidance.
- Never present the product as an emergency service or substitute for qualified medical, legal, financial, trade, or other professional help.
- Existing web behavior and existing tests must continue to pass.
- No production deployment, app-store submission, paid service activation, or merge to `main` without owner approval.
- All work is performed on `work/mobile-app-foundation`.

---

### Task 1: Replace the WebView with a native app foundation

**Files:**
- Modify: `mobile/App.tsx`
- Modify: `mobile/package.json`
- Modify: `mobile/app.json`
- Modify: `mobile/README.md`
- Create: `mobile/src/theme.ts`
- Create: `mobile/src/navigation/AppNavigator.tsx`
- Create: `mobile/src/screens/HomeScreen.tsx`
- Create: `mobile/src/screens/SettingsScreen.tsx`
- Create: `mobile/src/components/Screen.tsx`
- Create: `mobile/jest.config.js`
- Test: `mobile/src/navigation/AppNavigator.test.tsx`

**Interfaces:**
- `AppNavigator` renders the Home and Settings screens and owns the selected-screen state.
- `HomeScreen` receives `onOpenSettings: () => void`.
- `SettingsScreen` receives `onBack: () => void`.
- `theme.ts` exports a typed palette, spacing scale, and text styles used by all mobile screens.

- [ ] **Step 1: Add the focused failing test**

Add Jest/jest-expo configuration, the `test` script, and `@testing-library/react-native` test support. Tests assert that:
- The initial screen displays Life Fix AI branding, a problem-entry field, category selection, and a Settings action.
- Selecting Settings displays the Settings screen.
- Returning from Settings restores the Home screen.
- No WebView component or hosted production URL is required to render the native app.

- [ ] **Step 2: Verify the relevant failure**

Run: `cd mobile && npm test -- --runInBand`

Expected: the test command initially fails because the native navigation and screen components do not yet exist.

- [ ] **Step 3: Implement the minimum behavior**

Remove `react-native-webview` from the mobile dependency list and replace `mobile/App.tsx` with a native root component. Build the Home and Settings screens using React Native primitives, safe-area-aware layout, keyboard-safe input behavior, and accessible labels. Preserve the product's sophisticated, modern-boho direction using a restrained warm neutral base and teal accent. Keep navigation small and dependency-light; a two-screen state navigator is sufficient for this foundation.

- [ ] **Step 4: Verify the focused pass**

Run: `cd mobile && npm test -- --runInBand`

Expected: all navigation and native-render tests pass, with no WebView import or hosted URL reference in the mobile app entry path.

- [ ] **Step 5: Run the affected integration check**

Run: `cd mobile && npx expo config --type public && npx tsc --noEmit`

Expected: Expo resolves the app configuration and TypeScript reports no errors.

- [ ] **Step 6: Commit the passing deliverable**

```bash
git add mobile/App.tsx mobile/package.json mobile/app.json mobile/README.md mobile/src mobile/jest.config.js
git commit -m "feat: replace Life Fix AI webview with native app foundation"
```

### Task 2: Add local-first problem intake and saved fix history

**Files:**
- Create: `mobile/src/domain/fix.ts`
- Create: `mobile/src/storage/fixHistory.ts`
- Create: `mobile/src/screens/FixResultScreen.tsx`
- Modify: `mobile/src/screens/HomeScreen.tsx`
- Modify: `mobile/src/navigation/AppNavigator.tsx`
- Create: `mobile/src/storage/fixHistory.test.ts`
- Modify: `mobile/package.json` (add `@react-native-async-storage/async-storage`)
- Create: `mobile/src/domain/fix.test.ts`

**Interfaces:**
- `FixRecord` contains `id`, `problem`, `category`, `createdAt`, `urgency`, `title`, `summary`, `steps`, and `watch`.
- `createLocalFix(problem: string, category: string): FixRecord` adapts the existing deterministic logic for native use without importing browser globals.
- `loadFixHistory(): Promise<FixRecord[]>`, `saveFixHistory(items: FixRecord[]): Promise<void>`, and `deleteFix(id: string): Promise<void>` use AsyncStorage and validate persisted records.
- `FixResultScreen` receives `fix: FixRecord` and `onBack: () => void`.

- [ ] **Step 1: Add the focused failing tests**

Test that:
- A valid local fix is created for each supported routing category and for an urgent safety phrase.
- Problem text is trimmed and capped at 2,000 characters.
- Malformed JSON, malformed records, and unavailable storage return a safe empty history or a surfaced storage error without crashing the app.
- Saving, loading, and deleting records round-trip correctly.
- History is capped at 50 records, newest first.

- [ ] **Step 2: Verify the relevant failure**

Run: `cd mobile && npm test -- --runInBand`

Expected: tests fail because native domain and storage modules have not yet been implemented.

- [ ] **Step 3: Implement the minimum behavior**

Port the current deterministic fix behavior into a platform-neutral native module, retaining the existing web implementation unchanged. Use AsyncStorage for local history. Validate every loaded record before rendering. Show an understandable message if saving fails; do not silently claim a fix was saved. Add a History section with reopen and delete actions. Do not request account creation or network access for local fixes.

- [ ] **Step 4: Verify the focused pass**

Run: `cd mobile && npm test -- --runInBand`

Expected: all domain and persistence tests pass, including malformed-data and storage-failure cases.

- [ ] **Step 5: Run the affected integration check**

Run: `cd mobile && npx tsc --noEmit && npx expo config --type public`

Expected: native screens, domain types, and storage interfaces type-check and Expo configuration resolves.

- [ ] **Step 6: Commit the passing deliverable**

```bash
git add mobile/src
git commit -m "feat: add local fix history to Life Fix AI mobile"
```

### Task 3: Add secure Gemini key configuration and provider adapter

**Files:**
- Create: `mobile/src/ai/provider.ts`
- Create: `mobile/src/ai/geminiProvider.ts`
- Create: `mobile/src/ai/keyStore.ts`
- Create: `mobile/src/ai/responseSchema.ts`
- Modify: `mobile/src/screens/SettingsScreen.tsx`
- Create: `mobile/src/ai/geminiProvider.test.ts`
- Create: `mobile/src/ai/keyStore.test.ts`
- Modify: `mobile/package.json` (add `expo-secure-store`)
- Modify: `mobile/package.json`
- Modify: `mobile/README.md`

**Interfaces:**
- `AIMessage` is `{ role: "user" | "assistant"; content: string }`.
- `AIProvider` exposes `generateReply(messages: AIMessage[], category: string): Promise<AIReply>`.
- `AIReply` is `{ title: string; summary: string; steps: string[]; watch: string[]; urgency: "Low" | "Medium" | "High" }`.
- `saveApiKey(key: string): Promise<void>`, `readApiKey(): Promise<string | null>`, and `deleteApiKey(): Promise<void>` use Expo SecureStore.
- `GeminiProvider` implements `AIProvider` and accepts an injected `fetchImpl` for deterministic tests.

- [ ] **Step 1: Add the focused failing tests**

Test that:
- Missing or whitespace-only keys return a clear configuration error before making a network request.
- API keys are stored, read, replaced, and deleted through the SecureStore adapter.
- Provider requests use the expected Gemini HTTPS endpoint and JSON body, and never write the key to logs.
- HTTP 400/401, 403, 429, 5xx, timeout/network failures, empty candidate content, and malformed JSON produce typed, user-readable errors.
- Valid model responses are converted into the exact `AIReply` shape.
- Unexpected response properties and non-string list entries are rejected or safely omitted according to the response parser's explicit schema.

- [ ] **Step 2: Verify the relevant failure**

Run: `cd mobile && npm test -- --runInBand`

Expected: tests fail because provider and key-store modules do not yet exist.

- [ ] **Step 3: Implement the minimum behavior**

Add `expo-secure-store`. Implement a provider boundary and one Gemini REST adapter using native Fetch. Keep the key out of app constants and environment files. Settings must allow a user to enter, test, replace, and remove their own key; mask the key by default and never display it after saving. Explain that provider quotas and free-tier terms can change and that the user's key is a credential stored on their device. Use a request timeout and map provider failures to safe UI messages. Parse the model response into `AIReply`; do not render raw provider JSON.

- [ ] **Step 4: Verify the focused pass**

Run: `cd mobile && npm test -- --runInBand`

Expected: all provider parsing, error mapping, and key-store tests pass using mocked SecureStore and Fetch; no live key is required.

- [ ] **Step 5: Run the affected integration check**

Run: `cd mobile && npx tsc --noEmit && npx expo config --type public`

Expected: Expo recognizes SecureStore and the native TypeScript project passes.

- [ ] **Step 6: Commit the passing deliverable**

```bash
git add mobile/src mobile/package.json mobile/README.md
git commit -m "feat: add secure bring-your-own-key Gemini integration"
```

### Task 4: Add native AI conversation, safety routing, and buyer-ready setup documentation

**Files:**
- Create: `mobile/src/screens/AssistantScreen.tsx`
- Create: `mobile/src/ai/safety.ts`
- Create: `mobile/src/ai/conversation.ts`
- Modify: `mobile/src/navigation/AppNavigator.tsx`
- Modify: `mobile/src/screens/HomeScreen.tsx`
- Create: `mobile/src/ai/safety.test.ts`
- Create: `mobile/src/ai/conversation.test.ts`
- Modify: `mobile/README.md`
- Modify: `docs/BUYER-HANDOFF.md`
- Modify: `docs/CURRENT_QA_EVIDENCE.md`

**Interfaces:**
- `classifySafetyRisk(text: string): { level: "normal" | "urgent"; reason?: string }`.
- `sendConversationMessage(provider: AIProvider, history: AIMessage[], category: string, text: string): Promise<{ history: AIMessage[]; reply: AIReply }>`.
- `AssistantScreen` receives `category: string`, `initialProblem: string`, and `onSaveFix: (fix: FixRecord) => Promise<void>`.

- [ ] **Step 1: Add the focused failing tests**

Test that:
- Urgent phrases for fire, suspected gas leak, immediate violence, serious bleeding, poisoning, and self-harm trigger the safety route before any AI request.
- Safety route shows a clear instruction to contact local emergency services when there is immediate danger and does not ask the AI to diagnose the situation.
- Normal messages reach the provider and produce a structured assistant message.
- Empty user messages are not sent.
- Provider failures leave the prior conversation intact and show a retryable error.
- Conversation history sent to the provider preserves user/assistant order and does not include unrelated saved fixes.

- [ ] **Step 2: Verify the relevant failure**

Run: `cd mobile && npm test -- --runInBand`

Expected: safety and conversation tests fail because the modules and assistant screen do not yet exist.

- [ ] **Step 3: Implement the minimum behavior**

Build the assistant screen with readable message bubbles, a multiline input, send/loading states, and a clear retry action. Apply safety routing before calling Gemini. The app must not claim that AI can determine whether a site, person, device, structure, or medical condition is safe. Allow the user to save a completed structured fix into local history. Add clean setup instructions, supported provider configuration, privacy notes, limitations, test/build commands, and buyer ownership-transfer steps to the handoff docs.

- [ ] **Step 4: Verify the focused pass**

Run: `cd mobile && npm test -- --runInBand`

Expected: safety and conversation tests pass, including proof that urgent requests do not reach the provider adapter.

- [ ] **Step 5: Run the affected integration checks**

Run:
```bash
cd mobile && npx tsc --noEmit && npx expo config --type public && npx expo prebuild --no-install
cd .. && bun test && bun run build
```

Expected: native TypeScript and Expo configuration pass, native prebuild completes without a paid build service, all existing web tests pass, and the web production build succeeds.

- [ ] **Step 6: Commit the passing deliverable**

```bash
git add mobile/src mobile/README.md docs/BUYER-HANDOFF.md docs/CURRENT_QA_EVIDENCE.md
git commit -m "feat: add Life Fix AI native assistant and buyer setup guide"
```

## Release gate and unresolved decisions

The tasks above deliver the first native foundation and AI assistant milestone. They do not certify the entire product as buyer-ready. Photo Fix, camera/microphone permissions and voice, Supabase account/cloud sync, cross-device verification, app-store builds, privacy/legal review, deployment ownership transfer, and full device QA require separate implementation and acceptance gates before the sale listing can claim those capabilities.

The exact supported Gemini model must be selected at implementation time from the provider's currently available API models; the app must make the model configurable in one provider module rather than hard-coding it throughout the UI. A provider free tier is not guaranteed and may change.

Device-level acceptance requires a real Android device test and an iOS device or simulator test. Store submission and developer-account fees are outside this no-unapproved-cost plan and require separate approval.

The existing web app's behavior and its current pre-revenue disclosure remain unchanged until separately audited and updated with verified results.
