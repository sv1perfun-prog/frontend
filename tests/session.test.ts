import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loginUrl, safeRedirect } from "@/features/auth/redirect";
import { apiFetch } from "@/lib/api";
import { getToken, saveToken, SESSION_EXPIRED_EVENT } from "@/lib/auth";
import { services } from "@/lib/config";
import { json, logIn, stubFetch } from "./helpers";

const onExpired = vi.fn();
beforeEach(() => {
  onExpired.mockClear();
  window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
});
afterEach(() => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired));

const getOrders = () => apiFetch(services.order, "/api/orders", { auth: true });

describe("401 handling", () => {
  it("ends the session when user-service rejects the token", async () => {
    logIn();
    stubFetch(() => json(401));
    await expect(getOrders()).rejects.toMatchObject({ status: 401 });
    expect(getToken()).toBeNull();
    expect(onExpired).toHaveBeenCalledOnce();
  });

  it.each([
    ["accepts the token", () => json(200, { userId: 1 })],
    ["is down", () => Promise.reject(new TypeError("Failed to fetch"))],
  ])("keeps the session when user-service %s", async (_, validate) => {
    logIn();
    stubFetch((url) => (url.endsWith("/validate") ? validate() : json(401)));
    await expect(getOrders()).rejects.toMatchObject({ status: 503 });
    expect(getToken()).toBe("token");
    expect(onExpired).not.toHaveBeenCalled();
  });

  it("does not end a newer session because of an old request", async () => {
    logIn("old");
    stubFetch(() => {
      logIn("new");
      return json(401);
    });
    await expect(getOrders()).rejects.toMatchObject({ status: 401 });
    expect(getToken()).toBe("new");
  });

  it("treats wrong credentials as a normal error and sends no token to public endpoints", async () => {
    logIn();
    const fetchMock = stubFetch(() => json(401, { message: "Invalid credentials" }));
    await expect(apiFetch(services.user, "/api/auth/login", { method: "POST", body: {} })).rejects.toThrow(
      "Invalid credentials",
    );
    expect(new Headers(fetchMock.mock.calls[0][1]?.headers).has("Authorization")).toBe(false);
    expect(getToken()).toBe("token");
  });

  it("ends a session whose time has run out without calling the backend", async () => {
    saveToken("token", new Date(Date.now() - 1000).toISOString());
    const fetchMock = stubFetch(() => json(200));
    await expect(getOrders()).rejects.toMatchObject({ status: 401 });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(onExpired).toHaveBeenCalledOnce();
  });
});

describe("redirect after login", () => {
  it.each([
    ["/orders", "/orders"],
    ["/products/5?a=1", "/products/5?a=1"],
    [null, "/"],
    ["https://evil.example", "/"],
    ["//evil.example", "/"],
    ["/\\evil.example", "/"],
    ["/\t/evil.example", "/"],
    ["/.//evil.example", "/"],
    ["/login?next=/orders", "/"],
  ])("%s -> %s", (next, expected) => expect(safeRedirect(next)).toBe(expected));

  it("keeps the page in the login link", () => {
    expect(loginUrl("/orders", true)).toBe("/login?next=%2Forders&expired=1");
    expect(loginUrl("/")).toBe("/login");
  });
});
