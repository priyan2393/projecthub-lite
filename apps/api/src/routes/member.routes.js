import { Hono } from "hono";
import { prisma } from "@projecthub/db";
import { memberSchema } from "@projecthub/validation";
import { protect } from "../middleware/auth.js";

const router = new Hono();

// Enforce real JWT authentication across all member routes
router.use("*", protect);

// GET /api/projects/:projectId/members - Get all members for a project
router.get("/projects/:projectId/members", async (c) => {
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
        errors: ["Project does not exist or you do not have permission to view its members"],
      }, 404);
    }

    const members = await prisma.member.findMany({
      where: { projectId },
      orderBy: { createdAt: "asc" },
    });

    return c.json({
      success: true,
      message: "Members retrieved successfully",
      data: members,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve members",
      errors: [error.message],
    }, 500);
  }
});

// POST /api/projects/:projectId/members - Create a new member
router.post("/projects/:projectId/members", async (c) => {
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
        errors: ["Project does not exist or you do not have permission to add members to it"],
      }, 404);
    }

    const validation = memberSchema.safeParse(body);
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

    const { name, email, role } = validation.data;

    const member = await prisma.member.create({
      data: {
        projectId,
        name,
        email,
        role: role || "member",
      },
    });

    return c.json({
      success: true,
      message: "Member added successfully",
      data: member,
    }, 201);
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to add member",
      errors: [error.message],
    }, 500);
  }
});

// PATCH /api/members/:id - Update a member
router.patch("/members/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");
    const body = await c.req.json();

    // Verify member existence and project ownership
    const member = await prisma.member.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!member || member.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Member not found",
        errors: ["Member does not exist or you do not have permission to update it"],
      }, 404);
    }

    const validation = memberSchema.partial().safeParse(body);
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

    const { name, email, role } = validation.data;

    const updatedMember = await prisma.member.update({
      where: { id },
      data: {
        name: name !== undefined ? name : undefined,
        email: email !== undefined ? email : undefined,
        role: role !== undefined ? role : undefined,
      },
    });

    return c.json({
      success: true,
      message: "Member updated successfully",
      data: updatedMember,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to update member",
      errors: [error.message],
    }, 500);
  }
});

// DELETE /api/members/:id - Delete a member
router.delete("/members/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");

    // Verify member existence and project ownership
    const member = await prisma.member.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!member || member.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Member not found",
        errors: ["Member does not exist or you do not have permission to delete it"],
      }, 404);
    }

    await prisma.member.delete({
      where: { id },
    });

    return c.json({
      success: true,
      message: "Member deleted successfully",
      data: {},
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to delete member",
      errors: [error.message],
    }, 500);
  }
});

export default router;
