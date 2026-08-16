const portValue = process.env.PORT;
const databaseUrlValue = process.env.DATABASE_URL;
const jwtSecretValue = process.env.JWT_SECRET;
const firebaseProjectIdValue = process.env.FIREBASE_PROJECT_ID;
const firebaseClientEmailValue = process.env.FIREBASE_CLIENT_EMAIL;
const firebasePrivateKeyValue = process.env.FIREBASE_PRIVATE_KEY;

if (!portValue) {
  throw new Error('PORT is required.');
}

const port = Number(portValue);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

if (!databaseUrlValue) {
  throw new Error('DATABASE_URL is required.');
}

try {
  const url = new URL(databaseUrlValue);

  if (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:') {
    throw new Error();
  }
} catch {
  throw new Error('DATABASE_URL must be a valid PostgreSQL connection URL.');
}

if (!jwtSecretValue) {
  throw new Error('JWT_SECRET is required.');
}

if (jwtSecretValue.length < 32) {
  throw new Error('JWT_SECRET must contain at least 32 characters.');
}

const firebaseValues = [
  firebaseProjectIdValue,
  firebaseClientEmailValue,
  firebasePrivateKeyValue,
];
const hasFirebaseValue = firebaseValues.some((value) => Boolean(value));
const hasFirebaseConfig = firebaseValues.every((value) => Boolean(value));

if (hasFirebaseValue && !hasFirebaseConfig) {
  throw new Error(
    'FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY must all be provided.',
  );
}

if (firebaseClientEmailValue && !firebaseClientEmailValue.includes('@')) {
  throw new Error('FIREBASE_CLIENT_EMAIL must be a valid service account email.');
}

const firebasePrivateKey = firebasePrivateKeyValue?.replace(/\\n/g, '\n');

if (firebasePrivateKey && !firebasePrivateKey.includes('BEGIN PRIVATE KEY')) {
  throw new Error('FIREBASE_PRIVATE_KEY must be a valid private key.');
}

export const env = {
  port,
  databaseUrl: databaseUrlValue,
  jwtSecret: jwtSecretValue,
  firebase:
    hasFirebaseConfig &&
    firebaseProjectIdValue &&
    firebaseClientEmailValue &&
    firebasePrivateKey
      ? {
          projectId: firebaseProjectIdValue,
          clientEmail: firebaseClientEmailValue,
          privateKey: firebasePrivateKey,
        }
      : null,
};
