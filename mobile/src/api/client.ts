import { ApiError } from './api-error';

const apiUrlValue = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrlValue) {
  throw new Error('EXPO_PUBLIC_API_URL is required.');
}

let apiUrl: URL;

try {
  apiUrl = new URL(apiUrlValue);

  if (apiUrl.protocol !== 'http:' && apiUrl.protocol !== 'https:') {
    throw new Error();
  }
} catch {
  throw new Error('EXPO_PUBLIC_API_URL must be a valid HTTP or HTTPS URL.');
}

let accessToken: string | null = null;
let unauthorizedHandler: (() => void) | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getErrorMessage(payload: unknown, status: number) {
  if (
    isRecord(payload) &&
    isRecord(payload.error) &&
    typeof payload.error.message === 'string'
  ) {
    return payload.error.message;
  }

  return `Request failed with status ${status}.`;
}

export async function apiRequest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT';
    body?: unknown;
    authenticated?: boolean;
  } = {},
) {
  const { method = 'GET', body, authenticated = true } = options;
  const headers: Record<string, string> = { Accept: 'application/json' };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (authenticated) {
    if (!accessToken) {
      throw new ApiError('Authentication is required.', 401);
    }

    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${apiUrl.toString().replace(/\/$/, '')}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 204) {
    return undefined as T;
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new ApiError(`Server returned an invalid response with status ${response.status}.`, response.status);
  }

  if (!response.ok) {
    if (response.status === 401 && authenticated) {
      unauthorizedHandler?.();
    }

    throw new ApiError(getErrorMessage(payload, response.status), response.status);
  }

  if (!isRecord(payload) || !('data' in payload)) {
    throw new ApiError('Server returned an invalid response.', response.status);
  }

  return payload.data as T;
}
