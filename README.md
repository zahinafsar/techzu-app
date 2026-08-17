# Techzu

Techzu is a small social feed with JWT authentication, text posts, likes, comments, username
filtering, cursor pagination, and optional Firebase Cloud Messaging notifications.

The repository contains two independent projects:

```text
mobile/   React Native application created with Expo
server/   Express API backed by PostgreSQL through Prisma
```

There are no npm workspaces or shared packages. Install and run each project separately.

## Requirements

- Node.js 22 or newer
- npm 10 or newer
- A PostgreSQL database when the backend is connected
- Android Studio, an Android device, or an Expo development build for the mobile application
- Firebase and EAS accounts when notifications and APK generation are enabled

## Quick start

### Server

```bash
cd server
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

Update `DATABASE_URL` and `JWT_SECRET` in `server/.env` before running Prisma or the API.

### Mobile

```bash
cd mobile
cp .env.example .env
npm install
npm start
```

Set `EXPO_PUBLIC_API_URL` to an address reachable from the Android device. A physical device cannot
reach a server through the computer's `localhost` address.

Detailed instructions are available in [mobile/README.md](mobile/README.md) and
[server/README.md](server/README.md).

## Data flow

- Login and signup return a JWT and user record.
- The mobile app stores the session in Expo SecureStore.
- TanStack Query loads the feed in cursor-paginated pages.
- Creating a post prepends the returned post to matching feed caches.
- Reaction taps update cached feeds immediately and debounce the final state sent to the API.
- Comment mutations replace the affected post in every cached feed page.
- Authenticated `401` responses clear the stored session and query cache.
- Firebase notification delivery remains inactive until its server credentials and mobile native
  configuration are supplied.

## APK

After Firebase native configuration and EAS credentials are ready:

```bash
cd mobile
npx eas-cli build --platform android --profile preview
```

The `preview` profile produces an installable APK. Publishing the repository, building with an EAS
account, and uploading the APK to Google Drive require the owner's GitHub, Expo, and Google
credentials.
