# API Auth Demo

This directory contains the backend for the Expo Google/Apple authentication demo. It verifies Firebase ID tokens and exposes Swagger documentation.

## What it does

- Initializes Firebase Admin SDK with service-account credentials
- Verifies Firebase ID tokens with `adminAuth.verifyIdToken(...)`
- Exposes an auth endpoint that verifies an ID token and returns user information
- Returns interactive API docs at `/docs`

## Project scripts

```bash
npm install
npm run dev
npm run build
npm run start
npm run test
```

## Environment configuration

This project expects an `.env` file in `api/` based on `env.sample`:

```env
PORT=5000
BASE_URL=http://localhost:5000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

The private key must keep escaped newline characters so Firebase Admin can parse it correctly.

## Main endpoints

- `GET /` — health check / API status
- `GET /api` — calls a demo external API (`httpbin.org`)
- `POST /firebase/sign-in` — verifies an ID token and returns a user payload
## Swagger docs

Once the server is running:

```text
http://localhost:5000/docs
```

## Notes

- This backend is intentionally simple and not meant to be a full production auth service.
