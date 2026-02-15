import { z } from "zod";

export const createContactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name is too long"),
  email: z
    .string()
    .email("Invalid email address")
    .max(255)
    .optional()
    .or(z.literal("")),
  phone: z
    .string()
    .max(50, "Phone number is too long")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .max(255, "Company name is too long")
    .optional()
    .or(z.literal("")),
});

export type CreateContactInput = z.infer<typeof createContactSchema>;
