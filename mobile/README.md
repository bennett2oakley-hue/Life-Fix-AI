# Life Fix AI Mobile

Native Android and iOS application built with Expo and React Native. The mobile home and settings screens render natively and do not depend on the hosted web app.

## Current implementation status

- Native home screen and category selection.
- Native settings screen.
- Native navigation between home and settings.
- No WebView dependency.
- AI provider, local fix history, photo assistance, and cloud sync are not yet implemented. Do not represent them as available until their implementation and tests are complete.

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
