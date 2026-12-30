import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import LoginPage from "@/app/login/page";
import RegisterPage from "@/app/register/page";
import VerifyEmailPage from "@/app/verify-email/page";
import { registerSchema } from "@/features/auth/schemas";
import { getToken } from "@/lib/auth";
import { json, renderApp, stubFetch } from "./helpers";

const navigation = vi.hoisted(() => ({ push: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => navigation,
  useSearchParams: () => new URLSearchParams(navigation.search),
}));
beforeEach(() => navigation.push.mockClear());

const valid = {
  fullName: "Ada",
  email: "ada@example.com",
  password: "password1",
  confirmPassword: "password1",
  birthDate: "1990-05-20",
};

it("confirms the email with a single request in Strict Mode", async () => {
  navigation.search = "token=abc";
  let used = false;
  const fetchMock = stubFetch(() => {
    if (used) return json(400, { message: "Token was already used" });
    used = true;
    return json(200);
  });
  renderApp(<VerifyEmailPage />);
  await screen.findByText(/Your email is confirmed/);
  expect(fetchMock).toHaveBeenCalledOnce();
});

it("returns to the requested page after login", async () => {
  navigation.search = "next=/orders";
  const expiresAt = new Date(Date.now() + 60_000).toISOString();
  stubFetch(() => json(200, { accessToken: "jwt", tokenType: "Bearer", expiresAt }));
  renderApp(<LoginPage />);
  await userEvent.type(screen.getByLabelText("Email"), valid.email);
  await userEvent.type(screen.getByLabelText("Password"), valid.password);
  await userEvent.click(screen.getByRole("button", { name: "Log in" }));
  await waitFor(() => expect(navigation.push).toHaveBeenCalledWith("/orders"));
  expect(getToken()).toBe("jwt");
});

it("shows client and server validation messages next to the fields", async () => {
  const fetchMock = stubFetch(() =>
    json(400, { message: "Validation failed", fields: { email: "must be a real mailbox" } }),
  );
  renderApp(<RegisterPage />);
  const submit = screen.getByRole("button", { name: "Create account" });
  await userEvent.click(submit);
  await screen.findByText("Enter your full name.");
  expect(fetchMock).not.toHaveBeenCalled();

  await userEvent.type(screen.getByLabelText("Full name"), valid.fullName);
  await userEvent.type(screen.getByLabelText("Email"), valid.email);
  await userEvent.type(screen.getByLabelText(/^Password/), valid.password);
  await userEvent.type(screen.getByLabelText("Confirm password"), valid.confirmPassword);
  await userEvent.type(screen.getByLabelText("Birth date"), valid.birthDate);
  await userEvent.click(submit);
  await screen.findByText("must be a real mailbox");
  expect(screen.getByLabelText("Email").getAttribute("aria-invalid")).toBe("true");
  expect(screen.queryByText("Validation failed")).toBeNull();
});

it.each([
  ["mismatched passwords", { confirmPassword: "other" }],
  ["a password over 72 bytes", { password: "ї".repeat(40), confirmPassword: "ї".repeat(40) }],
  ["a future birth date", { birthDate: "2999-01-01" }],
])("rejects %s", (_, change) => {
  expect(registerSchema.safeParse(valid).success).toBe(true);
  expect(registerSchema.safeParse({ ...valid, ...change }).success).toBe(false);
});
