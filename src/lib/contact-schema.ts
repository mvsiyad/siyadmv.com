import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Name is too long.")
    // The name goes into the email subject, so keep it to a single line.
    .regex(/^[^\r\n]*$/, "Name must be a single line."),
  email: z.string().trim().max(254, "Email is too long.").email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message.")
    .max(5000, "Message is too long (5,000 characters max)."),
  // Honeypot: hidden from people, so only bots fill it in.
  website: z.string().max(200).optional(),
});

export interface ContactResponse {
  success: boolean;
  error?: string;
}
