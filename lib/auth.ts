const TOKEN_KEY = "bigtech.accessToken";
const EXPIRES_AT_KEY = "bigtech.accessTokenExpiresAt";
export const AUTH_CHANGED_EVENT = "bigtech-auth-changed";
/** Fired when a request finds out that the session is over, so the user must log in again. */
export const SESSION_EXPIRED_EVENT = "bigtech-session-expired";

/** Milliseconds since the epoch, or null when the token was stored without a usable expiry. */
export function getExpiresAt(): number | null {
  if (typeof window === "undefined") return null;
  const time = Date.parse(window.localStorage.getItem(EXPIRES_AT_KEY) ?? "");
  return Number.isNaN(time) ? null : time;
}

/** Returns the stored token, or null when there is none or it has expired. */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  const expiresAt = getExpiresAt();
  if (expiresAt !== null && expiresAt <= Date.now()) return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token: string, expiresAt: string): void {
  window.localStorage.setItem(EXPIRES_AT_KEY, expiresAt);
  window.localStorage.setItem(TOKEN_KEY, token);
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function clearToken(): void {
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(EXPIRES_AT_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

/** Ends the session that used the given token. A newer session is left alone. */
export function expireSession(token: string): void {
  if (window.localStorage.getItem(TOKEN_KEY) !== token) return;
  clearToken();
  window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

/** Ends a session whose token is still stored although its time has run out. */
export function expireStaleSession(): void {
  const token = window.localStorage.getItem(TOKEN_KEY);
  if (token !== null && getToken() === null) expireSession(token);
}

/** Notifies about login and logout, including those made in another tab. */
export function subscribeToAuth(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    // The key is null when the whole storage was cleared.
    if (event.key === null || event.key === TOKEN_KEY) onChange();
  };
  window.addEventListener(AUTH_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(AUTH_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
