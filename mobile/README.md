# Life Fix AI Mobile

Native Android and iOS application built with Expo and React Native. The mobile app renders native screens and does not depend on the hosted web app.

## Implemented in this branch

- Native home screen, category selection, and settings navigation.
- Working problem intake that generates a structured, deterministic first-step plan.
- Conservative keyword-based urgent-risk routing with an emergency-services notice.
- Input length cap and empty-input validation.
- Local saved-fix history with validated records, reopen, delete, and clear actions.
- Automated tests for navigation, normal plan generation, urgent routing, and local storage.
- No WebView dependency and no paid API requirement.

## Not yet implemented

- Generative AI provider or BYOK key management.
- Photo assistance, camera, or voice features.
- Account system, Supabase, or cloud sync.
- Physical-device acceptance testing or store-ready signed binaries.

Do not represent these unfinished features as available. The current mobile plan engine is deterministic guidance, not a generative AI model. Its keyword safety checks can miss emergencies.

## Development

```bash
npm install
npm start
```

## Tests and validation

```bash
npm test -- --runInBand
npx tsc --noEmit
npx expo config --type public
npx expo prebuild --no-install
```

## Android and iOS builds

Local native runs:

```bash
npm run android
npm run ios
```

Store-ready binaries require platform signing and developer accounts. Do not activate paid build services or incur account fees without owner approval.

## Existing web product

The responsive web app remains separate at https://life-fix-ai.onrender.com.
