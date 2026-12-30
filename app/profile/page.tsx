import Container from "@/components/Container";
import RequireAuth from "@/features/auth/components/RequireAuth";
import ProfileDetails from "@/features/profile/components/ProfileDetails";

export default function ProfilePage() {
  return (
    <Container>
      <RequireAuth action="to see your profile.">
        <ProfileDetails />
      </RequireAuth>
    </Container>
  );
}
