export type UserProfile = {
  id: number;
  email: string;
  fullName: string;
  /** Null for accounts created with Google. */
  birthDate: string | null;
  registeredAt: string;
  role: "USER" | "ADMIN";
  emailVerified: boolean;
};
