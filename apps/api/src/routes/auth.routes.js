import { Hono } from "hono";
import { setCookie, deleteCookie } from "hono/cookie";
import { registerSchema, loginSchema } from "@projecthub/validation";
import { registerUser, loginUser, getUserById } from "../services/auth.service.js";
import { generateToken } from "../utils/token.js";
import { protect } from "../middleware/auth.js";

const auth = new Hono();

const isProd = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60, // 7 days
};

// POST /api/auth/register
auth.post("/register", async (c) => {
  try {
    const body = await c.req.json();
    const validation = registerSchema.safeParse(body);

    if (!validation.success) {
      const errorMap = validation.error.issues.map((i) => ({
        field: i.path[0],
        message: i.message,
      }));
      return c.json({
        success: false,
        message: "Validation failed",
        errors: errorMap,
      }, 400);
    }

    const user = await registerUser(validation.data);
    const token = generateToken({ userId: user.id });

    setCookie(c, "token", token, cookieOptions);

    return c.json({
      success: true,
      message: "Account created successfully",
      data: user,
    }, 201);
  } catch (err) {
    return c.json({
      success: false,
      message: err.message || "Registration failed",
    }, 400);
  }
});

// POST /api/auth/login
auth.post("/login", async (c) => {
  try {
    const body = await c.req.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      const errorMap = validation.error.issues.map((i) => ({
        field: i.path[0],
        message: i.message,
      }));
      return c.json({
        success: false,
        message: "Validation failed",
        errors: errorMap,
      }, 400);
    }

    const user = await loginUser(validation.data);
    const token = generateToken({ userId: user.id });

    setCookie(c, "token", token, cookieOptions);

    return c.json({
      success: true,
      message: "Login successful",
      data: user,
    }, 200);
  } catch (err) {
    return c.json({
      success: false,
      message: err.message || "Login failed",
    }, 401);
  }
});

// POST /api/auth/logout
auth.post("/logout", (c) => {
  deleteCookie(c, "token", {
    path: "/",
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  });
  return c.json({
    success: true,
    message: "Logout successful",
  }, 200);
});

// GET /api/auth/me
auth.get("/me", protect, async (c) => {
  try {
    const userId = c.get("userId");
    const user = await getUserById(userId);

    if (!user) {
      return c.json({
        success: false,
        message: "User not found",
      }, 404);
    }

    return c.json({
      success: true,
      data: user,
    }, 200);
  } catch (err) {
    return c.json({
      success: false,
      message: err.message || "Failed to fetch user profile",
    }, 500);
  }
});

export default auth;
