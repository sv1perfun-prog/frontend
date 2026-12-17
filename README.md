# frontend

Next.js 16 + TypeScript storefront. It talks to the backend services only over HTTP and sends the Bearer token in the `Authorization` header.

Pages: product list, product details with "Place order", login, registration, and "My orders".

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
