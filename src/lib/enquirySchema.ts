import { z } from "zod";

export const ENQUIRY_TYPES = [
  "test_ride",
  "reown_exchange",
  "model_enquiry",
  "general_support",
] as const;

export const PREFERRED_SLOTS = [
  "Morning (10:00 – 13:00)",
  "Afternoon (13:00 – 16:30)",
  "Evening (16:30 – 19:30)",
] as const;

export const enquirySchema = z.object({
  enquiryType: z.enum(ENQUIRY_TYPES),
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name cannot exceed 100 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(120)
    .optional()
    .or(z.literal("")),
  modelSlug: z.string().trim().min(1, "Select a motorcycle model.").max(80),
  preferredCity: z
    .string()
    .trim()
    .min(2, "Select or enter your preferred Indian city.")
    .max(80),
  preferredDealer: z.string().trim().max(160).optional().or(z.literal("")),
  preferredDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid appointment date.")
    .optional()
    .or(z.literal("")),
  preferredTime: z.string().trim().max(60).optional().or(z.literal("")),
  currentMotorcycle: z.string().trim().max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please acknowledge the enquiry processing disclosure." }),
  }),
  // Anti-bot honeypot: must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;
