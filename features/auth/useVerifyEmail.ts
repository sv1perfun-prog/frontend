import { useQuery } from "@tanstack/react-query";
import { verifyEmail } from "./api";

/**
 * Confirms an email with its single-use token. A query is used instead of an effect because its
 * cache sends the request once per token, even when React Strict Mode mounts the page twice.
 * Every automatic repeat is off: a second request would report a used token as an error.
 */
export const useVerifyEmail = (token: string | null) =>
  useQuery({
    queryKey: ["verify-email", token],
    queryFn: async () => {
      await verifyEmail(token!);
      return true;
    },
    enabled: token !== null,
    retry: false,
    retryOnMount: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    gcTime: Infinity,
  });
