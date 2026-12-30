import { QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import { StrictMode, type ReactNode } from "react";
import { vi } from "vitest";
import { saveToken } from "@/lib/auth";
import { createQueryClient } from "@/lib/queryClient";

export const json = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), { status });

/** Replaces fetch. The handler gets the URL and the parsed request body. */
export function stubFetch(handler: (url: string, body: unknown) => Response | Promise<Response>) {
  const mock = vi.fn(async (url: string, init?: RequestInit) =>
    handler(url, init?.body ? JSON.parse(String(init.body)) : undefined),
  );
  vi.stubGlobal("fetch", mock);
  return mock;
}

export const logIn = (token = "token") => saveToken(token, new Date(Date.now() + 3_600_000).toISOString());

export const renderApp = (ui: ReactNode) =>
  render(
    <StrictMode>
      <QueryClientProvider client={createQueryClient()}>{ui}</QueryClientProvider>
    </StrictMode>,
  );
