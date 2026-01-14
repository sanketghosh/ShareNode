import { z } from "zod";

export const RegisterSchema = z.object({
  name: z
    .string()
    .nonempty("Name must be a valid string.")
    .max(60, "Maximum twenty characters allowed."),
  email: z.email("Email must valid to continue."),
  password: z.string().nonempty("Password must be filled."),
});

export const LoginSchema = z.object({
  email: z.email("Email must valid to continue."),
  password: z.string().nonempty("Password must be filled."),
});

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;
export type LoginSchemaType = z.infer<typeof LoginSchema>;
