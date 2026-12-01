# Expo App Auth Demo

This directory contains the Expo app for the repository's Firebase-based auth flow. It uses Expo Router, Expo AuthSession, and WebBrowser to receive a Firebase ID token through the configured app redirect URI.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add the required environment variables in `.env` or `.env.local`:

   ```env
   EXPO_PUBLIC_API_URL=http://localhost:5000
   EXPO_PUBLIC_FRONTEND_AUTH_URL=http://127.0.0.1:5500/frontend/index.html
   ```

3. Start the app:

   ```bash
   npx expo start
   ```

4. Run it in an emulator, simulator, or Expo Go.

## App flow

- `src/app/index.tsx` renders the sign-in screen.
- The app opens `FRONTEND_AUTH_URL` with a generated `state` value and Expo redirect URI.
- The browser page signs in with Google or Apple through Firebase.
- After retrieving the Firebase ID token, the browser shows a success screen. Clicking **Continue to App** validates and follows the redirect URI with the token and `state`.
- The app validates the callback `state`, sends the ID token to `POST /firebase/sign-in`, and displays the verified Firebase user.

## Useful scripts

```bash
npm start
npm run web
npm run android
npm run ios
npm run reset-project
npm run lint
```

## Notes

- This is a demo app intended for local development and testing.
- Make sure the callback URL is reachable while the app is running.
