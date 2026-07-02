import { verifyToken } from "../utils/token.js";
import { getCookie } from "hono/cookie";

export async function protect(c, next) {
  const token = getCookie(c, "token");

  if (!token) {
    return c.json({
      success: false,
      message: "Unauthorized access: Token missing",
    }, 401);
  }

  const decoded = verifyToken(token);
  if (!decoded || !decoded.userId) {
    return c.json({
      success: false,
      message: "Unauthorized access: Invalid or expired token",
    }, 401);
  }

  c.set("userId", decoded.userId);
  await next();
}
