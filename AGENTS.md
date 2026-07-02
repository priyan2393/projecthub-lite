# ProjectHub Lite Agent Instructions

## Default Assumptions

Unless explicitly told otherwise, always assume:

- JavaScript only
- Next.js App Router
- Tailwind CSS v4
- shadcn/ui
- Radix UI
- Hono backend
- Prisma ORM
- Neon PostgreSQL
- Zod validation
- Lucide icons
- Responsive design
- Mobile first
- Clean SaaS UI
- Neutral color palette
- Small reusable components
- No new dependencies
- Follow all docs in /docs

## Project Identity

ProjectHub Lite is a simple full stack project management app for students, freelancers, small teams, Brikx clients, and StackToHire students.

The product helps users manage projects, tasks, notes, members, deadlines, and progress.

## Tech Stack

Use only this stack:

- Next.js
- JavaScript
- Tailwind CSS
- shadcn/ui
- Hono.js
- PostgreSQL
- Neon
- Prisma ORM
- Zod
- React Hook Form
- TanStack Query later
- JWT with HttpOnly cookies
- Google OAuth later
- Gemini AI later

## Language Rule

Use JavaScript only.

Do not use TypeScript.

Do not create `.ts` or `.tsx` files.

Allowed file types:

- `.js`
- `.jsx`
- `.css`
- `.md`
- `.prisma`
- `.json`

## Scope Rule

Follow:

- docs/PRD.md
- docs/FEATURE_SCOPE.md
- docs/DESIGN_SYSTEM.md
- docs/API_PLAN.md
- docs/DATABASE_PLAN.md
- docs/AUTH_PLAN.md
- docs/VALIDATION_PLAN.md
- docs/UX_COPY.md
- docs/ICONS.md

Do not add features outside the docs.

## Not Allowed

Do not add:

- Chat
- Payments
- Invoices
- File uploads
- Calendar sync
- Notifications
- Video calls
- Mobile app
- Multi-company
- Advanced analytics
- Complex RBAC
- Drag and drop Kanban

## Code Quality Rules

- Keep files small and readable.
- One file should do one main job.
- Split large UI into components.
- Use clear folder names.
- Use clear function names.
- Avoid duplicate code.
- Avoid hardcoded random colors.
- Avoid random spacing values.
- Avoid unnecessary libraries.
- Do not rewrite unrelated files.
- Do not change architecture without approval.

## Component Rules

Create small components.

Good examples:

- Navbar.jsx
- HeroSection.jsx
- FeatureCard.jsx
- DashboardCard.jsx
- ProjectCard.jsx
- TaskItem.jsx
- EmptyState.jsx

Avoid huge files with many unrelated components.

## Design Rules

Follow `docs/DESIGN_SYSTEM.md`.

Use:

- Neutral grayscale SaaS style
- Clean spacing
- Soft borders
- Minimal shadows
- Rounded cards
- Clear typography
- Responsive layouts
- Minimal animation

Do not use:

- Neon colors
- Heavy glassmorphism
- Random gradients
- Over-animation
- Inconsistent icons

## API Rules

Follow `docs/API_PLAN.md`.

Use:

- REST routes
- JSON responses
- Zod validation
- Consistent success/error response shape
- Protected routes where required

## Database Rules

Follow `docs/DATABASE_PLAN.md`.

Use:

- Prisma
- PostgreSQL
- Neon
- Existing schema models only

Do not add new tables unless approved.

## Auth Rules

Use:

- JWT access token
- JWT refresh token
- HttpOnly cookies
- Password hashing
- Protected route middleware

Do not store JWT in localStorage.

## AI Rule

Gemini AI features are future features.

Do not build AI routes until the core app works.

## Build Rule

Build step by step.

Do not generate the full app in one attempt.

Before making major changes, explain:

- what files will be changed
- why they are needed
- what the result should be
