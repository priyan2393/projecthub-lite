import { Hono } from "hono";
import { prisma } from "@projecthub/db";
import { projectSchema } from "@projecthub/validation";
import { protect } from "../middleware/auth.js";

const router = new Hono();

// Enforce real JWT authentication across all project routes
router.use("*", protect);

// GET /api/projects - Get all projects for current user
router.get("/", async (c) => {
  try {
    const userId = c.get("userId");
    const projects = await prisma.project.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return c.json({
      success: true,
      message: "Projects retrieved successfully",
      data: projects,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve projects",
      errors: [error.message],
    }, 500);
  }
});

// POST /api/projects - Create a new project
router.post("/", async (c) => {
  try {
    const userId = c.get("userId");
    const body = await c.req.json();

    const validation = projectSchema.safeParse(body);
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

    const { title, description, status, deadline } = validation.data;

    const project = await prisma.project.create({
      data: {
        userId,
        title,
        description,
        status: status || "planned",
        deadline: deadline ? new Date(deadline) : null,
      },
    });

    return c.json({
      success: true,
      message: "Project created successfully",
      data: project,
    }, 201);
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to create project",
      errors: [error.message],
    }, 500);
  }
});

// GET /api/projects/:id - Retrieve a specific project
router.get("/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");

    const project = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!project) {
      return c.json({
        success: false,
        message: "Project not found",
        errors: ["Project does not exist or you do not have permission to view it"],
      }, 404);
    }

    return c.json({
      success: true,
      message: "Project retrieved successfully",
      data: project,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve project",
      errors: [error.message],
    }, 500);
  }
});

// PATCH /api/projects/:id - Update a specific project
router.patch("/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");
    const body = await c.req.json();

    // Partial validation since it's a PATCH request
    const validation = projectSchema.partial().safeParse(body);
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

    const existingProject = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!existingProject) {
      return c.json({
        success: false,
        message: "Project not found",
        errors: ["Project does not exist or you do not have permission to update it"],
      }, 404);
    }

    const { title, description, status, deadline } = validation.data;

    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        title: title !== undefined ? title : undefined,
        description: description !== undefined ? description : undefined,
        status: status !== undefined ? status : undefined,
        deadline: deadline !== undefined ? (deadline ? new Date(deadline) : null) : undefined,
      },
    });

    return c.json({
      success: true,
      message: "Project updated successfully",
      data: updatedProject,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to update project",
      errors: [error.message],
    }, 500);
  }
});

// DELETE /api/projects/:id - Delete a specific project
router.delete("/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");

    const existingProject = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!existingProject) {
      return c.json({
        success: false,
        message: "Project not found",
        errors: ["Project does not exist or you do not have permission to delete it"],
      }, 404);
    }

    await prisma.project.delete({
      where: { id },
    });

    return c.json({
      success: true,
      message: "Project deleted successfully",
      data: {},
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to delete project",
      errors: [error.message],
    }, 500);
  }
});

export default router;
