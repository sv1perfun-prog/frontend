"use client";

import QueryError from "@/components/QueryError";
import { container } from "@/components/styles";
import RequireAuth from "@/features/auth/components/RequireAuth";
import ChangePasswordForm from "@/features/profile/ChangePasswordForm";
import { useProfile } from "@/features/profile/queries";
import { formatCalendarDate } from "@/lib/format";

const term = "border-b border-line py-3.5 pr-9 text-muted";
const detail = "border-b border-line py-3.5 wrap-anywhere";

function Profile() {
  const { data: profile, error, refetch } = useProfile();

  return (
    <>
      <h1>Profile</h1>
      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-18">
        <div>
          {error && <QueryError message={`Could not load your profile: ${error.message}`} onRetry={() => refetch()} />}
          {!profile && !error && <p className="text-muted">Loading…</p>}
          {profile && (
            <dl className="grid grid-cols-[max-content_1fr] border-t border-gold">
              <dt className={term}>Full name</dt><dd className={detail}>{profile.fullName}</dd>
              <dt className={term}>Email</dt><dd className={detail}>{profile.email}</dd>
              <dt className={term}>Birth date</dt><dd className={detail}>{profile.birthDate ? formatCalendarDate(profile.birthDate) : "Not set"}</dd>
              <dt className={term}>Member since</dt><dd className={detail}>{new Date(profile.registeredAt).toLocaleDateString(undefined, { dateStyle: "long" })}</dd>
            </dl>
          )}
        </div>
        <ChangePasswordForm />
      </div>
    </>
  );
}

export default function ProfilePage() {
  return (
    <div className={container}>
      <RequireAuth action="to see your profile.">
        <Profile />
      </RequireAuth>
    </div>
  );
}
