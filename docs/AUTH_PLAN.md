# ProjectHub Lite Auth Plan

## Auth Stack

- Email/password login
- JWT access token
- JWT refresh token
- HttpOnly cookies
- Password hashing
- Google OAuth later
- Forgot password later

## Auth Build Order

1. Register
2. Login
3. Logout
4. Current user route
5. Protected routes
6. Refresh token
7. Forgot password
8. Google OAuth

## Token Storage

Use HttpOnly cookies.

Do not store JWT in localStorage.

## Cookies

Access token cookie:

- short expiry
- HttpOnly
- Secure in production
- SameSite Lax

Refresh token cookie:

- longer expiry
- HttpOnly
- Secure in production
- SameSite Lax

## Register Flow

1. User enters name, email, password
2. Validate using Zod
3. Check if email already exists
4. Hash password
5. Create user
6. Return success response

## Login Flow

1. User enters email and password
2. Validate using Zod
3. Find user by email
4. Compare password
5. Create access token
6. Create refresh token
7. Set both in HttpOnly cookies
8. Return user data

## Logout Flow

1. Clear access token cookie
2. Clear refresh token cookie
3. Return success response

## Forgot Password Later

Needs:

- password_reset_tokens table
- email provider
- reset token
- reset link
- token expiry
- token single-use rule

## Google OAuth Later

Needs:

- oauth_accounts table
- Google client id
- Google client secret
- callback URL
- account linking rule

## Protected Route Rule

Protected routes must check the access token before allowing request.

If token is invalid:

```json
{
  "success": false,
  "message": "Unauthorized"
}
```
