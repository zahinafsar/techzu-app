import * as SecureStore from 'expo-secure-store';

import type { AuthSession } from './types';

const sessionKey = 'techzu-auth-session';

function isSession(value: unknown): value is AuthSession {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const session = value as Record<string, unknown>;
  const user = session.user;

  return (
    typeof session.token === 'string' &&
    typeof user === 'object' &&
    user !== null &&
    typeof (user as Record<string, unknown>).id === 'string' &&
    typeof (user as Record<string, unknown>).name === 'string' &&
    typeof (user as Record<string, unknown>).username === 'string' &&
    typeof (user as Record<string, unknown>).email === 'string'
  );
}

export async function readSession() {
  const storedSession = await SecureStore.getItemAsync(sessionKey);

  if (!storedSession) {
    return null;
  }

  try {
    const session: unknown = JSON.parse(storedSession);

    if (!isSession(session)) {
      await SecureStore.deleteItemAsync(sessionKey);
      return null;
    }

    return session;
  } catch {
    await SecureStore.deleteItemAsync(sessionKey);
    return null;
  }
}

export async function writeSession(session: AuthSession) {
  await SecureStore.setItemAsync(sessionKey, JSON.stringify(session));
}

export async function deleteSession() {
  await SecureStore.deleteItemAsync(sessionKey);
}

