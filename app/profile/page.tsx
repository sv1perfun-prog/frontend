"use client";

import QueryError from "@/components/QueryError";
import RequireAuth from "@/features/auth/components/RequireAuth";
import ChangePasswordForm from "@/features/profile/ChangePasswordForm";
import { useProfile } from "@/features/profile/queries";
import { formatCalendarDate } from "@/lib/format";

function Profile() {
  const { data: profile, error, refetch } = useProfile();

  return (
    <>
      <h1>Profile</h1>
      <div className="profile">
        <div>
          {error && <QueryError message={`Could not load your profile: ${error.message}`} onRetry={() => refetch()} />}
          {!profile && !error && <p className="muted">Loading…</p>}
          {profile && (
            <dl className="details">
              <dt>Full name</dt><dd>{profile.fullName}</dd>
              <dt>Email</dt><dd>{profile.email}</dd>
              <dt>Birth date</dt><dd>{profile.birthDate ? formatCalendarDate(profile.birthDate) : "Not set"}</dd>
              <dt>Member since</dt><dd>{new Date(profile.registeredAt).toLocaleDateString(undefined, { dateStyle: "long" })}</dd>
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
    <div className="container">
      <RequireAuth action="to see your profile.">
        <Profile />
      </RequireAuth>
    </div>
  );
}
