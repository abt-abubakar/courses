import { z } from "zod";

export const landingSchema = z.object({
  id: z.string(),
});

export type Landing = z.infer<typeof landingSchema>;
