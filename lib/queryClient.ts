import { QueryClient } from "@tanstack/react-query";
import { ApiError, NETWORK_ERROR } from "./api";

const MAX_RETRIES = 2;
const STALE_TIME_MS = 30_000;

/** First part of the key of every query that belongs to the logged-in user. */
export const PRIVATE_SCOPE = "private";

/** Only failures that may go away by themselves are retried, never a 4xx answer. */
export function shouldRetry(failureCount: number, error: Error): boolean {
  if (failureCount >= MAX_RETRIES) return false;
  return !(error instanceof ApiError) || error.status === NETWORK_ERROR || error.status >= 500;
}

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: { queries: { staleTime: STALE_TIME_MS, retry: shouldRetry } },
  });

let browserQueryClient: QueryClient | undefined;

/** One client per server render, one shared client in the browser. */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") return createQueryClient();
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}
