import { z } from "zod"

export const waitlistSignupSchema = z.object({
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .email("Enter a valid email address.")
    .transform((value) => value.toLowerCase()),
})

export type WaitlistSignupInput = z.infer<typeof waitlistSignupSchema>
