import { apiFetch } from "@/lib/api";
import { services } from "@/lib/config";
import type { ChangePasswordValues, LoginValues, RegisterValues } from "./schemas";
import type { LoginResponse } from "./types";

const post = <T = void>(path: string, body: unknown, auth = false) =>
  apiFetch<T>(services.user, `/api/auth/${path}`, { method: "POST", body, auth });

export const login = (values: LoginValues) => post<LoginResponse>("login", values);
export const loginWithGoogle = (idToken: string) => post<LoginResponse>("google", { idToken });
export const register = (values: RegisterValues) => post("register", values);
export const verifyEmail = (token: string) => post("verify-email", { token });
export const resendVerification = (email: string) => post("resend-verification", { email });
export const forgotPassword = (email: string) => post("forgot-password", { email });
export const resetPassword = (values: { token: string; newPassword: string; confirmPassword: string }) =>
  post("reset-password", values);
export const changePassword = (values: ChangePasswordValues) => post("change-password", values, true);
