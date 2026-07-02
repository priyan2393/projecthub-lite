import { Hono } from "hono";
import { prisma } from "@projecthub/db";
import { protect } from "../middleware/auth.js";

const router = new Hono();

// Enforce real JWT authentication across dashboard stats routes
router.use("*", protect);

// GET /api/dashboard/stats - Get project/task metrics
router.get("/dashboard/stats", async (c) => {
  try {
    const userId = c.get("userId");

    // Fetch metric counts in parallel using Promise.all
    const [totalProjects, activeProjects, completedProjects, pendingTasks] = await Promise.all([
      prisma.project.count({
        where: { userId },
      }),
      prisma.project.count({
        where: { userId, status: "active" },
      }),
      prisma.project.count({
        where: { userId, status: "completed" },
      }),
      prisma.task.count({
        where: {
          project: { userId },
          status: { in: ["todo", "doing"] },
        },
      }),
    ]);

    return c.json({
      success: true,
      message: "Dashboard stats retrieved successfully",
      data: {
        totalProjects,
        activeProjects,
        completedProjects,
        pendingTasks,
      },
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve dashboard stats",
      errors: [error.message],
    }, 500);
  }
});

export default router;
