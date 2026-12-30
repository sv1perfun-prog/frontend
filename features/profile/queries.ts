import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import { PRIVATE_SCOPE } from "@/lib/queryClient";
import type { UserProfile } from "./types";

export const useProfile = () =>
  useQuery({
    queryKey: [PRIVATE_SCOPE, "profile"],
    queryFn: () => apiFetch<UserProfile>(services.user, "/api/users/me", { auth: true }),
  });
