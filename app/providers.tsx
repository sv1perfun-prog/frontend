"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import SessionWatcher from "@/features/auth/components/SessionWatcher";
import CartHydrator from "@/features/cart/components/CartHydrator";
import { getQueryClient } from "@/lib/queryClient";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      <SessionWatcher />
      <CartHydrator />
      {children}
    </QueryClientProvider>
  );
}
