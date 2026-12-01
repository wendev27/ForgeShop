# ForgeShop

ForgeShop is a frontend-only Next.js storefront implementation for demonstrating an end-to-end engineering delivery pipeline.

## Implemented frontend

- Storefront homepage based on the supplied desktop and mobile Framer references
- Product catalog and dynamic product details
- Mock login and registration forms
- Shared, locally persisted shopping cart
- Mock checkout and order confirmation
- Mock customer order history and order details
- Mock administrator product list, creation, editing, and deletion

## Stack

- Next.js App Router
- React
- Strict TypeScript
- Tailwind CSS
- Frontend-only mock services and data

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

No automated test script is currently defined.

## Routes

| Area | Routes |
| --- | --- |
| Storefront | `/`, `/products`, `/products/[slug]` |
| Authentication | `/login`, `/register` |
| Customer | `/cart`, `/checkout`, `/orders`, `/orders/[id]` |
| Administration | `/admin/products`, `/admin/products/new`, `/admin/products/[id]` |

## Architecture notes

- `src/app` owns routes and layouts.
- `src/components` contains shared layout and UI primitives.
- `src/features` owns domain types, mock data, services, cart state, and feature UI.
- Cart contents use local storage only. Passwords, payment data, and authentication secrets are never stored.
- Authentication, checkout, orders, and admin mutations are mock frontend behaviors. They are not secure role authorization or production integrations.

## Design references

- `forgeshop_design_system.md`
- `forgeshop_homepage_desktop/code.html`
- `forgeshop_homepage_mobile/code.html`
