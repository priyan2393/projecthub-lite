import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { prisma } from "@projecthub/db";
import { cors } from "hono/cors";
import projectRoutes from "./routes/project.routes.js";
import taskRoutes from "./routes/task.routes.js";
import noteRoutes from "./routes/note.routes.js";
import memberRoutes from "./routes/member.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = new Hono();

const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";

// Enable CORS for frontend requests
app.use("/api/*", cors({
  origin: frontendUrl,
  credentials: true,
  allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization"],
}));

app.get("/api/health", (c) => {
  return c.json({
    success: true,
    message: "ProjectHub Lite API is running",
  });
});

app.get("/api/db-check", async (c) => {
  const usersCount = await prisma.user.count();

  return c.json({
    success: true,
    message: "Database connected successfully",
    data: {
      usersCount,
    },
  });
});

// Mount auth, projects, tasks, notes, members, and dashboard routes
app.route("/api/auth", authRoutes);
app.route("/api/projects", projectRoutes);
app.route("/api", taskRoutes);
app.route("/api", noteRoutes);
app.route("/api", memberRoutes);
app.route("/api", dashboardRoutes);

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

serve({
  fetch: app.fetch,
  port,
});

console.log(`API running on http://localhost:${port}`);