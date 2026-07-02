import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().max(1000).optional(),
  status: z.enum(["planned", "active", "completed", "paused"]).optional(),
  deadline: z.string().optional(),
});