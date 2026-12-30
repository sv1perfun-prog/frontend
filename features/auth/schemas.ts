import { z } from "zod";

const MIN_PASSWORD_LENGTH = 8;
// BCrypt only uses the first 72 bytes. Non-Latin characters take more than one byte each.
const MAX_PASSWORD_BYTES = 72;
const MAX_TEXT_LENGTH = 255;

// The same rule as <input type="email">, so existing accounts are not rejected by a stricter one.
const email = z
  .email({ pattern: z.regexes.html5Email, error: "Enter a valid email address." })
  .max(MAX_TEXT_LENGTH, "The email is too long.");

const newPassword = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters.`)
  .refine((value) => value.trim() !== "", "The password cannot be blank.")
  .refine((value) => new TextEncoder().encode(value).length <= MAX_PASSWORD_BYTES, "The password is too long.");

const mismatch = { path: ["confirmPassword"], error: "Passwords do not match." };

/** Today's local date as "YYYY-MM-DD", which compares correctly as text. */
function today(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, "Enter your full name.").max(MAX_TEXT_LENGTH, "The name is too long."),
    email,
    password: newPassword,
    confirmPassword: z.string(),
    birthDate: z
      .string()
      .min(1, "Enter your birth date.")
      .refine((value) => value === "" || value < today(), "The birth date must be in the past."),
  })
  .refine((values) => values.password === values.confirmPassword, mismatch);

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({ newPassword, confirmPassword: z.string() })
  .refine((values) => values.newPassword === values.confirmPassword, mismatch);

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword,
    confirmPassword: z.string(),
  })
  .refine((values) => values.newPassword === values.confirmPassword, mismatch);

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
