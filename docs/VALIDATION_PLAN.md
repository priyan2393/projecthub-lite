# ProjectHub Lite Validation Plan

## Validation Stack

Use:

- Zod
- React Hook Form
- JavaScript

Do not use TypeScript for now.

Zod will validate:

- Frontend forms
- Backend API requests

## Why Zod

Zod prevents bad data from entering the app.

Examples:

- Empty project title
- Invalid email
- Very short password
- Invalid task priority
- Invalid project status
- Wrong date format

## Validation Rule

All important forms and API routes must use Zod.

Do not trust frontend data.

Backend must validate again before saving to database.

## Register Schema

Fields:

- name
- email
- password

Rules:

- name required
- name minimum 2 characters
- email must be valid
- password minimum 8 characters

## Login Schema

Fields:

- email
- password

Rules:

- email must be valid
- password required

## Project Schema

Fields:

- title
- description
- status
- deadline

Rules:

- title required
- title minimum 3 characters
- title maximum 100 characters
- description optional
- description maximum 1000 characters
- status must be one of:
  - planned
  - active
  - completed
  - paused
- deadline optional date

## Task Schema

Fields:

- title
- description
- status
- priority
- dueDate

Rules:

- title required
- title minimum 3 characters
- title maximum 120 characters
- description optional
- status must be one of:
  - todo
  - doing
  - done
- priority must be one of:
  - low
  - medium
  - high
- dueDate optional date

## Note Schema

Fields:

- content

Rules:

- content required
- content minimum 2 characters
- content maximum 2000 characters

## Member Schema

Fields:

- name
- email
- role

Rules:

- name required
- name minimum 2 characters
- email must be valid
- role must be one of:
  - owner
  - member
  - viewer

## Forgot Password Schema

Fields:

- email

Rules:

- email must be valid

## Reset Password Schema

Fields:

- token
- password

Rules:

- token required
- password minimum 8 characters

## Important Rule

Frontend validation improves user experience.

Backend validation protects the database.
