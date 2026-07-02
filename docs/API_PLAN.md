# ProjectHub Lite API Plan

## Backend Stack

- Hono.js
- JavaScript
- Prisma ORM
- PostgreSQL
- Neon Database
- Zod Validation
- JWT Authentication using HttpOnly Cookies

---

## Base URL

Local Development: http://localhost:4000

API Prefix: /api

Final API Example:http://localhost:4000/api/projects

## API Principles

- REST API style
- JSON request and response bodies
- Consistent response format
- Validation using Zod
- Authentication using JWT
- Protected routes use HttpOnly cookies
- Never trust frontend input
- Validate all requests before business logic

---

## Standard Success Response

```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {}
}
```

---

## Standard Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

## Authentication Strategy

Authentication Method:

- JWT Access Token
- JWT Refresh Token
- HttpOnly Cookies

Storage:

- Access Token → HttpOnly Cookie
- Refresh Token → HttpOnly Cookie

Future:

- Google OAuth
- Account Linking

---

# Health Routes

## Health Check

```txt
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "ProjectHub Lite API is running"
}
```

---

# Authentication Routes

## Register

```txt
POST /api/auth/register
```

Validation:

- name required
- email valid
- password minimum 8 characters

Authentication Required:

```txt
No
```

---

## Login

```txt
POST /api/auth/login
```

Validation:

- email valid
- password required

Authentication Required:

```txt
No
```

---

## Logout

```txt
POST /api/auth/logout
```

Authentication Required:

```txt
Yes
```

---

## Current User

```txt
GET /api/auth/me
```

Authentication Required:

```txt
Yes
```

---

## Refresh Session

```txt
POST /api/auth/refresh
```

Authentication Required:

```txt
Yes
```

---

## Future Routes

```txt
POST /api/auth/forgot-password
POST /api/auth/reset-password
GET  /api/auth/google
GET  /api/auth/google/callback
```

---

# Dashboard Routes

## Dashboard Statistics

```txt
GET /api/dashboard/stats
```

Authentication Required:

```txt
Yes
```

Example Response:

```json
{
  "success": true,
  "data": {
    "totalProjects": 5,
    "activeProjects": 2,
    "completedProjects": 2,
    "pendingTasks": 7
  }
}
```

---

# Project Routes

## Get Projects

```txt
GET /api/projects
```

---

## Create Project

```txt
POST /api/projects
```

Validation:

- title required
- title min 3 chars
- description optional
- deadline optional

---

## Get Project Details

```txt
GET /api/projects/:id
```

---

## Update Project

```txt
PATCH /api/projects/:id
```

---

## Delete Project

```txt
DELETE /api/projects/:id
```

Authentication Required:

```txt
Yes
```

---

# Task Routes

## Get Tasks

```txt
GET /api/projects/:projectId/tasks
```

---

## Create Task

```txt
POST /api/projects/:projectId/tasks
```

Validation:

- title required
- priority required
- status required

---

## Update Task

```txt
PATCH /api/tasks/:id
```

---

## Delete Task

```txt
DELETE /api/tasks/:id
```

Authentication Required:

```txt
Yes
```

---

# Note Routes

## Get Notes

```txt
GET /api/projects/:projectId/notes
```

---

## Create Note

```txt
POST /api/projects/:projectId/notes
```

Validation:

- content required

---

## Update Note

```txt
PATCH /api/notes/:id
```

---

## Delete Note

```txt
DELETE /api/notes/:id
```

Authentication Required:

```txt
Yes
```

---

# Member Routes

## Get Members

```txt
GET /api/projects/:projectId/members
```

---

## Add Member

```txt
POST /api/projects/:projectId/members
```

Validation:

- name required
- email valid
- role valid

---

## Update Member

```txt
PATCH /api/members/:id
```

---

## Remove Member

```txt
DELETE /api/members/:id
```

Authentication Required:

```txt
Yes
```

---

# Search Routes

## Search Projects

```txt
GET /api/projects/search?q=
```

---

## Search Tasks

```txt
GET /api/tasks/search?q=
```

Authentication Required:

```txt
Yes
```

---

# Validation Rules

Use Zod from the beginning.

Validation happens in:

- frontend forms
- backend routes

Technology:

- React Hook Form
- Zod
- JavaScript only

No TypeScript for now.

---

# Authorization Rules

Users can:

- view their own projects
- edit their own projects
- delete their own projects

Users cannot:

- access other users' projects
- access other users' tasks
- access other users' notes

---

# API Build Order

1. Health Route
2. Register
3. Login
4. JWT Middleware
5. Current User Route
6. Dashboard Stats
7. Project CRUD
8. Task CRUD
9. Notes CRUD
10. Members CRUD
11. Refresh Token
12. Forgot Password
13. Google OAuth
14. Gemini AI Routes
