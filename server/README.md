# Techzu Server

Express REST API using Prisma 7 and PostgreSQL.
Every HTTP request is logged to the server console with Morgan's `dev` format.

## Setup

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

No migration is included because the database connection will be supplied separately.

## Environment

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | Yes | Integer from 1 through 65535 |
| `DATABASE_URL` | Yes | PostgreSQL connection URL |
| `JWT_SECRET` | Yes | Secret containing at least 32 characters |
| `FIREBASE_PROJECT_ID` | Together | Firebase service-account project ID |
| `FIREBASE_CLIENT_EMAIL` | Together | Firebase service-account email |
| `FIREBASE_PRIVATE_KEY` | Together | Firebase service-account private key |

Firebase variables are optional as a group. Supplying only part of the group stops startup with a
configuration error. Newlines in `FIREBASE_PRIVATE_KEY` may be represented as `\n`.

## API responses

Successful requests wrap their value in `data`:

```json
{
  "data": {}
}
```

Errors use a consistent shape:

```json
{
  "error": {
    "message": "Request validation failed.",
    "status": 400
  }
}
```

Protected endpoints require:

```text
Authorization: Bearer <jwt>
```

## Endpoints

### `POST /api/auth/signup`

Creates an account and returns the user and JWT.

```json
{
  "name": "Zahin Afsar",
  "username": "zahinafsar",
  "email": "zahin@example.com",
  "password": "secure-password"
}
```

### `POST /api/auth/login`

Returns the user and JWT for valid credentials.

```json
{
  "email": "zahin@example.com",
  "password": "secure-password"
}
```

### `GET /api/posts`

Returns posts newest first. Query parameters:

| Parameter | Required | Description |
| --- | --- | --- |
| `cursor` | No | Post ID returned as `nextCursor` |
| `limit` | No | Page size from 1 through 30; default is 10 |
| `username` | No | Case-insensitive username filter |

```json
{
  "data": {
    "items": [],
    "nextCursor": null
  }
}
```

### `POST /api/posts`

Creates a text-only post with a maximum of 280 characters.

```json
{
  "content": "A new post"
}
```

### `PUT /api/posts/:id/like`

Sets the authenticated user's like state and returns the updated post.

```json
{
  "liked": true
}
```

### `POST /api/posts/:id/comment`

Adds a comment and returns the updated post.

```json
{
  "content": "A new comment"
}
```

### `PUT /api/notifications/token`

Registers or refreshes the current device token.

```json
{
  "token": "fcm-device-token",
  "platform": "android"
}
```

### `GET /api/health`

Returns the API process status without authentication.
