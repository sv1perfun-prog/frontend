// NEXT_PUBLIC_* values are inlined at build time. Keep each reference literal.
// Defaults point at the host ports used by docker compose and by local `npm run dev`.
export const services = {
  user: process.env.NEXT_PUBLIC_USER_SERVICE_URL ?? "http://localhost:8091",
  product: process.env.NEXT_PUBLIC_PRODUCT_SERVICE_URL ?? "http://localhost:8082",
  order: process.env.NEXT_PUBLIC_ORDER_SERVICE_URL ?? "http://localhost:8083",
};

// Empty value hides the Google sign-in button.
export const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";
