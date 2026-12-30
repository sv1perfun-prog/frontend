import { expireSession, expireStaleSession, getToken } from "./auth";
import { services } from "./config";

/** Status of an ApiError when no response arrived, so it is unknown if the request was processed. */
export const NETWORK_ERROR = 0;

export class ApiError extends Error {
  readonly status: number;
  /** Validation messages by field name, when the backend sent them. */
  readonly fields: Readonly<Record<string, string>>;

  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

type ApiRequest = {
  method?: "GET" | "POST";
  body?: unknown;
  /** Sends the Bearer token. Public endpoints must leave it out. */
  auth?: boolean;
};

/** Calls a backend service. Every failure is thrown as an ApiError. */
export async function apiFetch<T>(baseUrl: string, path: string, request: ApiRequest = {}): Promise<T> {
  const headers = new Headers();
  if (request.body !== undefined) headers.set("Content-Type", "application/json");

  const token = request.auth ? getToken() : null;
  if (request.auth && !token) {
    expireStaleSession();
    throw new ApiError(401, "Please log in to continue.");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await send(`${baseUrl}${path}`, {
    method: request.method ?? "GET",
    headers,
    body: request.body === undefined ? undefined : JSON.stringify(request.body),
  });
  if (response.ok) {
    // Endpoints such as forgot-password answer 202 with an empty body.
    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }
  if (response.status === 401 && token) throw await handleUnauthorized(baseUrl, token);
  throw await toApiError(response);
}

async function send(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    throw new ApiError(NETWORK_ERROR, "Could not reach the server. Check your connection and try again.");
  }
}

/**
 * The product and order services also answer 401 when they cannot reach user-service. The session
 * is ended only after user-service itself has rejected the token.
 */
async function handleUnauthorized(baseUrl: string, token: string): Promise<ApiError> {
  if (baseUrl === services.user || (await isTokenRejected(token))) {
    expireSession(token);
    return new ApiError(401, "Your session has expired. Please log in again.");
  }
  return new ApiError(503, "We could not check your session right now. Try again in a moment.");
}

async function isTokenRejected(token: string): Promise<boolean> {
  try {
    const response = await fetch(`${services.user}/api/auth/validate`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.status === 401;
  } catch {
    return false;
  }
}

async function toApiError(response: Response): Promise<ApiError> {
  const fallback = `Request failed (${response.status})`;
  try {
    const body = await response.json();
    return new ApiError(response.status, body?.message ?? fallback, body?.fields ?? {});
  } catch {
    // Body is not JSON; keep the generic message.
    return new ApiError(response.status, fallback);
  }
}
