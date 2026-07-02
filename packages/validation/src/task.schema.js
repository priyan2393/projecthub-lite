import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().max(1000).optional(),
  status: z.enum(["todo", "doing", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  dueDate: z.string().optional(),
});