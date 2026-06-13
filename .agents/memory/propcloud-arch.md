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
- `/api/users/me` (GET + PATCH), `/api/users/subscription`, `/api/users/subscription/checkout`

## Known API wiring gotchas
- Users router MUST be mounted as `router.use("/users", usersRouter)` — without the prefix the routes land at `/api/me` (404).
- The OpenAPI spec uses `patch` for `updateCurrentUser` — server must use `router.patch`, not `router.put`.
- `PUT /api/users/me` was the original wrong method; generated client always sends PATCH.
- `GET /api/users/me` auto-creates a user record (upsert on first visit); `PATCH /api/users/me` also upserts if the record is somehow missing.

## Radix Select / shadcn gotcha
- `<SelectItem value="">` throws a runtime crash: "A <Select.Item /> must have a value prop that is not an empty string."
- Use a sentinel like `"__none__"` for the "None / unassigned" option, and filter it out in form submission logic.

## Tenant dropdown in dialogs
- Leases and Payments dialogs show ALL tenants (no property filter). Filtering by propertyId caused empty lists when tenants were created without a property assignment.
- **Why:** Most tenants are assigned a property at lease-creation time, not at tenant-creation time.

## Cache invalidation pattern
- After any mutation, call `qc.invalidateQueries({ queryKey: get<List>QueryKey() })` in `onSuccess`.
- The tenant maintenance page (tenant portal) was missing this — list didn't refresh after submit.
