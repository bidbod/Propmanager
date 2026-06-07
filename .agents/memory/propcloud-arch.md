---
name: Propcloud architecture
description: Key decisions, constraints, and wiring patterns for the Propcloud property management SaaS.
---

## Stack
- Frontend: React + Vite at `artifacts/propcloud-web`, preview path `/`
- Backend: Express 5 at `artifacts/api-server`, port 8080
- DB: PostgreSQL via Drizzle ORM, schema at `lib/db/src/schema/`
- Auth: Clerk (`@clerk/express` server, `@clerk/react` client)
- API client: Orval-generated hooks at `lib/api-client-react`, custom fetch at `lib/api-client-react/src/custom-fetch.ts`
- Codegen command: `pnpm --filter @workspace/api-spec run codegen`
- DB push command: `pnpm --filter @workspace/db run push`

## Tier limits (enforced server-side)
- Free: max 3 properties, max 20 AI receipt scans/month, no e-signing
- Pro: $29/mo — unlimited properties, unlimited scans, e-signing
- Business: $79/mo — everything in Pro + team members

## Codegen collision rule
**Why:** Orval generates `<OperationId>Params` type in BOTH `api.ts` (Zod) AND `types/` (TS interface) when an operation has BOTH path params AND query params. This causes a TS2308 export collision.
**Fix:** Make the query param a path param instead (e.g. `/properties/{id}/financials/{year}` not `?year=`). Operations with ONLY path params or ONLY query params don't collide.

## Auth token wiring (web)
- `setAuthTokenGetter(() => getToken())` called in `ClerkQueryClientCacheInvalidator` component (inside ClerkProvider + QueryClientProvider)
- Uses Clerk's `useAuth().getToken()` to attach Bearer tokens to all API calls
- Do NOT call `setupClerkWhitelabelAuth()` again — already provisioned

## API client base URL
- Set to `/api` in orval config — no runtime `setBaseUrl` needed for web (same-origin proxy)
- For Expo/mobile, would need `setBaseUrl(API_HOST)`

## All API routes wired at `/api/*`
- `/api/dashboard/summary`, `/api/dashboard/activity`
- `/api/properties`, `/api/properties/:id`, `/api/properties/:id/financials/:year`
- `/api/tenants`, `/api/tenants/:id`
- `/api/receipts`, `/api/receipts/by-category`, `/api/receipts/:id`, `/api/receipts/scan`
- `/api/payments`, `/api/payments/checkout`
- `/api/maintenance`, `/api/maintenance/:id`
- `/api/messages/threads`, `/api/messages`
- `/api/applications`, `/api/applications/:id`
- `/api/listings`, `/api/listings/:id`, `/api/listings/:id/syndicate`
- `/api/leases`, `/api/leases/:id`, `/api/leases/:id/send-for-signing`
- `/api/reports/year-end`, `/api/reports/income-expense`
- `/api/me`, `/api/subscription`, `/api/subscription/checkout`
