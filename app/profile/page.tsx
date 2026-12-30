"use client";

import Container from "@/components/Container";
import { DetailItem, DetailList } from "@/components/DetailList";
import Loading from "@/components/Loading";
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
      <div className="grid items-start gap-12 md:grid-cols-2 md:gap-18">
        <div>
          {error && <QueryError message={`Could not load your profile: ${error.message}`} onRetry={() => refetch()} />}
          {!profile && !error && <Loading />}
          {profile && (
            <DetailList>
              <DetailItem label="Full name">{profile.fullName}</DetailItem>
              <DetailItem label="Email">{profile.email}</DetailItem>
              <DetailItem label="Birth date">{profile.birthDate ? formatCalendarDate(profile.birthDate) : "Not set"}</DetailItem>
              <DetailItem label="Member since">
                {new Date(profile.registeredAt).toLocaleDateString(undefined, { dateStyle: "long" })}
              </DetailItem>
            </DetailList>
          )}
        </div>
        <ChangePasswordForm />
      </div>
    </>
  );
}

export default function ProfilePage() {
  return (
    <Container>
      <RequireAuth action="to see your profile.">
        <Profile />
      </RequireAuth>
    </Container>
  );
}
