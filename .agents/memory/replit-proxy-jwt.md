---
name: Replit proxy JWT auth
description: Session cookies are silently dropped by Replit's path-based proxy — JWT Bearer tokens are the only reliable auth mechanism for this project.
---

## Rule
Never rely solely on session cookies for auth in this project. Always issue a JWT token in the login response body, store it in `localStorage`, and send it as `Authorization: Bearer <token>` on every API request.

**Why:** Replit's path-based reverse proxy (frontend at `/`, API at `/api`) does not reliably forward `Set-Cookie` response headers or `Cookie` request headers between the browser and the API service. Every `/api/auth/me` request returns 401 even after a successful login because the session cookie is never received.

**How to apply:**
- Server: `artifacts/api-server/src/lib/jwt.ts` — `signToken` / `verifyToken` using `SESSION_SECRET`
- Server: auth routes return `{ role, token, user }` — token is a signed JWT
- Server: `requireAuth` middleware calls `resolveRole()` which checks Bearer header first, session fallback second; attaches `jwtPayload` to `req`
- Server: routes that need student identity use `getStudentCtx(req)` which reads from `jwtPayload` or session
- Client: `artifacts/smart-practice/src/lib/auth-token.ts` — `storeToken` / `getToken` / `clearToken` (localStorage)
- Client: `main.tsx` calls `setAuthTokenGetter(() => getToken())` once at startup
- Client: login `onSuccess` stores token and populates query cache with `queryClient.setQueryData` (avoids redundant `/api/auth/me` fetch)
- Client: logout calls `clearToken()` before redirecting
