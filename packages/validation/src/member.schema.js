import { z } from "zod";

export const memberSchema = z.object({
  name: z.string().min(2),
  email: z.string().email("Enter a valid email"),
  role: z.enum(["owner", "member", "viewer"]).optional(),
});