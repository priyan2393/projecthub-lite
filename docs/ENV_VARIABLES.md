# Environment Variables Configuration Guide

This document outlines the environment variables required for deploying the ProjectHub Lite monorepo.

## Backend Environment Variables (`apps/api`)

These variables must be configured in your backend hosting environment (e.g., Railway or Render).

| Variable Name | Required / Optional | Description | Example / Default |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | **Required** | The connection string for your Neon PostgreSQL database instance. | `postgresql://user:password@ep-mute-cell-aoflhxb5.ap-southeast-1.neon.tech/dbname?sslmode=require` |
| `JWT_ACCESS_SECRET` | **Required** | Secret key used for signing Short-Lived Access JWT tokens. Keep this secure in production. | `a_very_long_random_string_for_access_secret` |
| `JWT_REFRESH_SECRET` | **Required** | Secret key used for signing Long-Lived Refresh JWT tokens. Keep this secure in production. | `a_very_long_random_string_for_refresh_secret` |
| `NODE_ENV` | **Required** | Defines the environment mode. Determines secure flag settings for auth cookies. | `production` (use `development` locally) |
| `FRONTEND_URL` | **Required** | The URL where the Next.js client is hosted. Used to configure CORS origins and authorization cookie domains. | `https://projecthub-lite.vercel.app` |

---

## Frontend Environment Variables (`apps/web`)

These variables must be configured in your Vercel project settings.

| Variable Name | Required / Optional | Description | Example / Default |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | **Required** | The API endpoint URL pointing to the deployed backend server. | `https://projecthub-api.railway.app/api` |

---

## Production CORS & Cookie Integration Notes

### 1. Cross-Origin Resource Sharing (CORS)
- The backend API utilizes Hono CORS middleware to validate credentials fetch queries.
- In production, `FRONTEND_URL` must point to the exact deployment domain of your Next.js application (without a trailing slash). Wildcards (`*`) cannot be used when `credentials: "include"` is enabled.

### 2. Cookie Attributes & Domain Settings
- Auth JWT tokens are set as HttpOnly, Secure cookies (`SameSite=None` in cross-origin environments, or `SameSite=Lax` if API and Web share a custom apex domain).
- Ensure that the `Secure` flag is enabled (Hono handles this dynamically when `NODE_ENV=production` is set).
- If your frontend and backend are hosted on separate primary domains (e.g. `vercel.app` and `railway.app`), ensure `SameSite=None` is active to permit cookie transmission.
