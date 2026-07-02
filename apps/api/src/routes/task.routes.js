import { Hono } from "hono";
import { prisma } from "@projecthub/db";
import { taskSchema } from "@projecthub/validation";
import { protect } from "../middleware/auth.js";

const router = new Hono();

// Enforce real JWT authentication across all task routes
router.use("*", protect);

// GET /api/projects/:projectId/tasks - Get all tasks for a project
router.get("/projects/:projectId/tasks", async (c) => {
  try {
    const userId = c.get("userId");
    const projectId = c.req.param("projectId");

    // Validate project ownership
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId },
    });

    if (!project) {
      return c.json({
        success: false,
        message: "Project not found",
        errors: ["Project does not exist or you do not have permission to view its tasks"],
      }, 404);
    }

    const tasks = await prisma.task.findMany({
      where: { projectId },
      orderBy: { createdAt: "asc" },
    });

    return c.json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve tasks",
      errors: [error.message],
    }, 500);
  }
});

// POST /api/projects/:projectId/tasks - Create a new task
router.post("/projects/:projectId/tasks", async (c) => {
  try {
    const userId = c.get("userId");
    const projectId = c.req.param("projectId");
    const body = await c.req.json();

    // Validate project ownership
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId },
    });

    if (!project) {
      return c.json({
        success: false,
        message: "Project not found",
        errors: ["Project does not exist or you do not have permission to add tasks to it"],
      }, 404);
    }

    const validation = taskSchema.safeParse(body);
    if (!validation.success) {
      const errors = validation.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return c.json({
        success: false,
        message: "Validation failed",
        errors,
      }, 400);
    }

    const { title, description, status, priority, dueDate } = validation.data;

    const task = await prisma.task.create({
      data: {
        projectId,
        title,
        description,
        status: status || "todo",
        priority: priority || "medium",
        dueDate: dueDate ? new Date(dueDate) : null,
      },
    });

    return c.json({
      success: true,
      message: "Task created successfully",
      data: task,
    }, 201);
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to create task",
      errors: [error.message],
    }, 500);
  }
});

// PATCH /api/tasks/:id - Update a task
router.patch("/tasks/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");
    const body = await c.req.json();

    // Verify task existence and project ownership
    const task = await prisma.task.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!task || task.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Task not found",
        errors: ["Task does not exist or you do not have permission to update it"],
      }, 404);
    }

    const validation = taskSchema.partial().safeParse(body);
    if (!validation.success) {
      const errors = validation.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return c.json({
        success: false,
        message: "Validation failed",
        errors,
      }, 400);
    }

    const { title, description, status, priority, dueDate } = validation.data;

    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        title: title !== undefined ? title : undefined,
        description: description !== undefined ? description : undefined,
        status: status !== undefined ? status : undefined,
        priority: priority !== undefined ? priority : undefined,
        dueDate: dueDate !== undefined ? (dueDate ? new Date(dueDate) : null) : undefined,
      },
    });

    return c.json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to update task",
      errors: [error.message],
    }, 500);
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete("/tasks/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");

    // Verify task existence and project ownership
    const task = await prisma.task.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!task || task.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Task not found",
        errors: ["Task does not exist or you do not have permission to delete it"],
      }, 404);
    }

    await prisma.task.delete({
      where: { id },
    });

    return c.json({
      success: true,
      message: "Task deleted successfully",
      data: {},
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to delete task",
      errors: [error.message],
    }, 500);
  }
});

export default router;
