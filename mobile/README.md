# Techzu Mobile

Expo and React Native client for the Techzu social feed.

## Setup

```bash
cp .env.example .env
npm install
npm start
```

Required environment variable:

| Variable | Description |
| --- | --- |
| `EXPO_PUBLIC_API_URL` | Complete API base URL ending in `/api` |

Optional notification flag:

| Variable | Description |
| --- | --- |
| `EXPO_PUBLIC_NOTIFICATIONS_ENABLED` | Set to `true` only after native Firebase setup |

For an Android emulator, the host machine is commonly reachable through `10.0.2.2`. A physical
device normally needs the computer's LAN address.

## Structure

```text
src/
  app/             Expo Router routes and native stack layout
  api/             HTTP client, query client, cache helpers, and one hook per endpoint
  components/      Reusable interface components and create-post modal
  notifications/  Native permission and FCM token registration
  screens/         Login, signup, feed, and comments screens
  state/           Authentication and application providers
```

## Firebase activation

1. Add the Android application `com.zahinafsar.techzu` to a Firebase project.
2. Download `google-services.json` into the mobile project.
3. Add `"googleServicesFile": "./google-services.json"` under `expo.android` in `app.json`.
4. Set `EXPO_PUBLIC_NOTIFICATIONS_ENABLED=true`.
5. Create a native development build or EAS APK. Remote notifications are not available through
   Expo Go on Android.

## APK build

```bash
npx eas-cli build --platform android --profile preview
```

The `preview` profile in `eas.json` uses the APK build type.
