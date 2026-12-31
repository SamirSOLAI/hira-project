import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),
  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email format")),
  password: z.string()
    .min(8, "Password must contain at least 8 characters")
    .refine((value) => Buffer.byteLength(value, "utf8") <= 72,
      "Password exceeds bcrypt's 72-byte limit"),
});

export type SignupInput = z.infer<typeof signupSchema>;
