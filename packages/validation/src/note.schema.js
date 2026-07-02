import { z } from "zod";

export const noteSchema = z.object({
  content: z.string().min(2).max(2000),
});