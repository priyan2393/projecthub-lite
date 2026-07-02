# ProjectHub Lite Deployment Plan

This guide details the step-by-step procedure to deploy the ProjectHub Lite monorepo to production.

## Architecture Overview

- **Database**: Neon PostgreSQL (Serverless Database)
- **Backend API**: Hono.js Server hosted on **Railway** (Primary) or **Render** (Alternative)
- **Frontend App**: Next.js App Router hosted on **Vercel**

---

## 1. Database Setup (Neon PostgreSQL)

1. Sign in to your [Neon Console](https://neon.tech/).
2. Create a new project named `projecthub-lite` and select your target region.
3. Retrieve your connection string (`DATABASE_URL`) from the dashboard:
   - Ensure the connection format is `postgresql://...`
   - Grab the pooled or direct connection string.
4. Locally run database migrations to deploy the schema tables:
   ```bash
   npx prisma db push --schema=packages/db/prisma/schema.prisma
   ```

---

## 2. Backend Deployment

The Hono backend is located in the `apps/api` directory of the monorepo.

### Option A: Deploy on Railway (Recommended)

1. Sign in to [Railway](https://railway.app/).
2. Click **New Project** -> **Deploy from GitHub repo** -> Select `projecthub-lite`.
3. In the project settings, specify the following parameters:
   - **Root Directory**: `apps/api`
   - **Build Command**: `npm install && npm run build` (or let Railway auto-detect the monorepo lockfile).
   - **Start Command**: `node src/index.js`
4. Add the following **Environment Variables** (see [ENV_VARIABLES.md](file:///d:/projecthub-lite/docs/ENV_VARIABLES.md) for details):
   - `DATABASE_URL`
   - `JWT_ACCESS_SECRET`
   - `JWT_REFRESH_SECRET`
   - `NODE_ENV=production`
   - `FRONTEND_URL` (Set this to your Vercel URL once the frontend is deployed).
5. Expose a public domain under the Railway service settings (e.g. `https://projecthub-api.railway.app`).

### Option B: Deploy on Render (Alternative)

1. Sign in to [Render](https://render.com/).
2. Click **New** -> **Web Service** -> Link your GitHub repository.
3. Configure the following service options:
   - **Name**: `projecthub-api`
   - **Region**: Select region close to your Neon database database.
   - **Root Directory**: `apps/api`
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node src/index.js`
4. Add your Environment Variables in the **Environment** tab.
5. Deploy the service and retrieve the generated API URL (e.g. `https://projecthub-api.onrender.com`).

---

## 3. Frontend Deployment (Vercel)

The Next.js frontend is located in the `apps/web` directory of the monorepo.

1. Sign in to [Vercel](https://vercel.com/).
2. Click **Add New** -> **Project** -> Import the `projecthub-lite` repository.
3. Configure the Project settings:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `apps/web`
   - **Build & Development Settings**:
     - Keep default Next.js build options.
4. Add the following **Environment Variable**:
   - `NEXT_PUBLIC_API_URL` (Set this to your deployed Hono API backend domain + `/api`, e.g., `https://projecthub-api.railway.app/api`).
5. Click **Deploy**. Vercel will build and assign a public production URL (e.g. `https://projecthub-lite.vercel.app`).
6. **Important Hook**: Copy this Vercel deployment URL and update the `FRONTEND_URL` environment variable in your Hono backend settings (Railway or Render) to configure CORS origins and allow HttpOnly cookie transfer.
