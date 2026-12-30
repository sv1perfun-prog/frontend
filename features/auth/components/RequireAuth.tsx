"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import Loading from "@/components/Loading";
import { loginUrl } from "../redirect";
import { useAuth } from "../useAuth";

type Props = { action: string; children: ReactNode };

/** Shows the content only to a logged-in user. The backend still checks every request. */
export default function RequireAuth({ action, children }: Props) {
  const { status, token } = useAuth();
  const pathname = usePathname();

  if (status === "loading") return <Loading />;
  if (status === "anonymous") return <p className="my-4"><Link href={loginUrl(pathname)}>Log in</Link> {action}</p>;
  // A different account starts with fresh component state.
  return <Fragment key={token}>{children}</Fragment>;
}
