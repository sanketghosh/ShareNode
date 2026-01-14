import { z } from "zod";

export const MutateBlogSchema = z.object({
  title: z
    .string()
    .max(100, "Maximum 100 characters allowed in title.")
    .nonempty("Title field must be filled."),
  content: z.string().nonempty("The content field must be filled."),
  categoryId: z.string().nonempty("Must select a category"),
  tagIds: z
    .array(z.string("Tag element must be a string."))
    .nonempty("Must select at least one tag"),
  postStatus: z.boolean(),
});

export type MutateBlogSchemaType = z.infer<typeof MutateBlogSchema>;
