const HOME = "/";
const AUTH_PAGES = ["/login", "/register", "/forgot-password", "/reset-password", "/verify-email"];

/** Accepts only paths inside this site, so a crafted link cannot send the user elsewhere after login. */
export function safeRedirect(next: string | null): string {
  if (!next?.startsWith("/")) return HOME;
  const base = "http://internal.invalid";
  let url: URL;
  try {
    url = new URL(next, base);
  } catch {
    return HOME;
  }
  if (url.origin !== base || url.pathname.startsWith("//") || AUTH_PAGES.includes(url.pathname)) return HOME;
  return url.pathname + url.search + url.hash;
}

export function loginUrl(next: string, expired = false): string {
  const params = new URLSearchParams();
  const target = safeRedirect(next);
  if (target !== HOME) params.set("next", target);
  if (expired) params.set("expired", "1");
  const query = params.toString();
  return query ? `/login?${query}` : "/login";
}
