const portValue = process.env.PORT;
const databaseUrlValue = process.env.DATABASE_URL;
const jwtSecretValue = process.env.JWT_SECRET;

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

export const env = {
  port,
  databaseUrl: databaseUrlValue,
  jwtSecret: jwtSecretValue,
};

