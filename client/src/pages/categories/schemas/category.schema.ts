import { z } from "zod";

export const CategorySchema = z.object({
  name: z
    .string("Tag label must be a valid string")
    .min(2, "Minimum 2 characters required.")
    .max(20, "The length should not be more than 12 characters long.")
    .regex(/^[\w\s-]+$/, "Only letters, numbers, spaces and hyphens allowed."),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;
