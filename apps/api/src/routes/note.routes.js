import { Hono } from "hono";
import { prisma } from "@projecthub/db";
import { noteSchema } from "@projecthub/validation";
import { protect } from "../middleware/auth.js";

const router = new Hono();

// Enforce real JWT authentication across all note routes
router.use("*", protect);

// GET /api/projects/:projectId/notes - Get all notes for a project
router.get("/projects/:projectId/notes", async (c) => {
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
        errors: ["Project does not exist or you do not have permission to view its notes"],
      }, 404);
    }

    const notes = await prisma.note.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
    });

    return c.json({
      success: true,
      message: "Notes retrieved successfully",
      data: notes,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to retrieve notes",
      errors: [error.message],
    }, 500);
  }
});

// POST /api/projects/:projectId/notes - Create a new note
router.post("/projects/:projectId/notes", async (c) => {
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
        errors: ["Project does not exist or you do not have permission to add notes to it"],
      }, 404);
    }

    const validation = noteSchema.safeParse(body);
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

    const { content } = validation.data;

    const note = await prisma.note.create({
      data: {
        projectId,
        content,
      },
    });

    return c.json({
      success: true,
      message: "Note created successfully",
      data: note,
    }, 201);
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to create note",
      errors: [error.message],
    }, 500);
  }
});

// PATCH /api/notes/:id - Update a note
router.patch("/notes/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");
    const body = await c.req.json();

    // Verify note existence and project ownership
    const note = await prisma.note.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!note || note.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Note not found",
        errors: ["Note does not exist or you do not have permission to update it"],
      }, 404);
    }

    const validation = noteSchema.partial().safeParse(body);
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

    const { content } = validation.data;

    const updatedNote = await prisma.note.update({
      where: { id },
      data: {
        content: content !== undefined ? content : undefined,
      },
    });

    return c.json({
      success: true,
      message: "Note updated successfully",
      data: updatedNote,
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to update note",
      errors: [error.message],
    }, 500);
  }
});

// DELETE /api/notes/:id - Delete a note
router.delete("/notes/:id", async (c) => {
  try {
    const userId = c.get("userId");
    const id = c.req.param("id");

    // Verify note existence and project ownership
    const note = await prisma.note.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!note || note.project.userId !== userId) {
      return c.json({
        success: false,
        message: "Note not found",
        errors: ["Note does not exist or you do not have permission to delete it"],
      }, 404);
    }

    await prisma.note.delete({
      where: { id },
    });

    return c.json({
      success: true,
      message: "Note deleted successfully",
      data: {},
    });
  } catch (error) {
    return c.json({
      success: false,
      message: "Failed to delete note",
      errors: [error.message],
    }, 500);
  }
});

export default router;
