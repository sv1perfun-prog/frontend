# frontend

Next.js 16 + TypeScript storefront. It talks to the backend services only over HTTP and sends the Bearer token in the `Authorization` header.

Pages: product list, product details, cart with checkout, "My orders", profile with password change, login, registration, email confirmation and password reset.

## Structure

| Folder | Content |
|--------|---------|
| `app/` | Routes and pages |
| `features/<domain>/` | Code of one domain: `auth`, `catalog`, `cart`, `orders`, `profile` |
| `components/` | Shared UI without domain logic, plus the site header |
| `lib/` | API client, session storage, query client, formatting |
| `tests/` | Vitest tests |

Styles use Tailwind CSS. The colors, fonts and sizes of the design are defined in the Tailwind configuration, `@theme` in `app/theme.css`; use them (`bg-accent`, `text-muted`) instead of raw values. Repeated markup is a component (`Button`, `Notice`, `DetailList`), not a copied set of classes.

State rules:

- Server data lives in TanStack Query. Do not copy it into Zustand.
- Query keys of the logged-in user's data start with `PRIVATE_SCOPE`, so logout clears them.
- Pages use the cart only through `useCart()`. It is stored in `localStorage` as product IDs and quantities.
- Forms use React Hook Form with a Zod schema that mirrors the backend validation.

Checkout sends one `POST /api/orders` per unit, because order-service has no quantity or cart yet. It is not atomic: units that were not ordered stay in the cart.

## Run with Docker

From the project root (see `.env.example` for overrides):

```bash
docker compose up --build frontend
```

Open http://localhost:3000.

The `NEXT_PUBLIC_*` service URLs are baked in at build time. If you change them, rebuild the image with `--build`.

## Run locally without Docker

```bash
npm install
npm run dev
```

The defaults in `lib/config.ts` point at `localhost:8091` (user), `8082` (product) and `8083` (order).

## Checks

```bash
npm run lint
npm run typecheck
npm test
```
