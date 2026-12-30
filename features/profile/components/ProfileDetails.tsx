"use client";

import DetailItem from "@/components/DetailItem";
import DetailList from "@/components/DetailList";
import Loading from "@/components/Loading";
import QueryError from "@/components/QueryError";
import { formatCalendarDate } from "@/lib/format";
import { useProfile } from "../queries";
import ChangePasswordForm from "./ChangePasswordForm";

export default function ProfileDetails() {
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
