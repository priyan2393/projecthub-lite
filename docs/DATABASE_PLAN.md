Database: PostgreSQL
Hosting: Neon
ORM: Prisma
No local PostgreSQL install needed at first

# ProjectHub Lite Database Plan

## Database Stack

Validation:

- Use Zod in backend API routes
- Use Zod in frontend forms with React Hook Form
- JavaScript only for now
- No TypeScript until later migration phase

ProjectHub Lite uses:

- PostgreSQL
- Neon for hosted PostgreSQL
- Prisma ORM
- JavaScript only for now
- TypeScript migration later

## Database Hosting Rule

Use Neon PostgreSQL first.

Do not install PostgreSQL locally during the beginner setup.

Local PostgreSQL can be learned later.

## Main Tables

- users
- projects
- tasks
- notes
- members
- password_reset_tokens
- oauth_accounts later

## Table: users

Stores registered users.

Fields:

- id
- name
- email
- password_hash
- avatar_url
- auth_provider
- created_at
- updated_at

Rules:

- email must be unique
- password_hash is required for email/password users
- password_hash can be empty for Google OAuth users later

## Table: projects

Stores project records.

Fields:

- id
- user_id
- title
- description
- status
- deadline
- owner_name
- created_at
- updated_at

Relations:

- one user has many projects
- one project has many tasks
- one project has many notes
- one project has many members

Project statuses:

- planned
- active
- completed
- paused

## Table: tasks

Stores tasks inside projects.

Fields:

- id
- project_id
- title
- description
- status
- priority
- due_date
- created_at
- updated_at

Task statuses:

- todo
- doing
- done

Task priorities:

- low
- medium
- high

## Table: notes

Stores project notes and updates.

Fields:

- id
- project_id
- content
- created_at
- updated_at

## Table: members

Stores members attached to a project.

Fields:

- id
- project_id
- name
- email
- role
- created_at
- updated_at

Member roles:

- owner
- member
- viewer

## Table: password_reset_tokens

Used later for forgot password.

Fields:

- id
- user_id
- token_hash
- expires_at
- used_at
- created_at

Rules:

- token should expire
- token should be hashed before storing
- token should be single-use

## Table: oauth_accounts

Used later for Google OAuth.

Fields:

- id
- user_id
- provider
- provider_account_id
- created_at
- updated_at

Providers:

- google

## Data Ownership Rules

- Users can only access their own projects.
- Tasks belong to projects.
- Notes belong to projects.
- Members belong to projects.
- Deleting a project should delete its tasks, notes, and members.

## Prisma Setup Plan

Prisma will live inside:
packages/db

Expected files:
packages/db/
prisma/
schema.prisma
migrations/
src/
client.js
package.json

## Environment Variable

Required:
DATABASE_URL="postgresql://..."

The `DATABASE_URL` will come from Neon.

## Beginner Rule

First we create the database schema.

Then we run migration.

Then we seed sample data.

Then we connect Hono API.
