# Kilobank UI: login page

1. `ng new kilobank-ui --routing --style=scss` (no SSR), then `cd kilobank-ui`
2. Delete the generated `src/app/app.*` files (v20+ generates `app.ts`) and copy this folder's `src/` and `proxy.conf.json` over yours.
3. In `angular.json`, under `projects > kilobank-ui > architect > serve > options`, add:
   `"proxyConfig": "proxy.conf.json"`
4. `ng serve`, then open http://localhost:4200

## Backend contract this UI expects
- `POST /auth/login`  body `{ "email": "...", "password": "..." }` -> `200 { "token": "..." }`; `401` on bad credentials
- `GET /me` with `Authorization: Bearer <token>` -> `200 { "displayName": "...", "email": "..." }`; `401` if the token is missing or expired

The dev proxy forwards `/api/*` to `http://localhost:8080/*`, so no CORS setup is needed while developing.
