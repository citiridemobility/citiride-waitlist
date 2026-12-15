import { z } from "zod";
import { DRIVER_VEHICLE_ACCESS_OPTIONS } from "@/types/waitlist";

export const newsletterSubscriptionSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
});

export const waitlistEntrySchema = z.object({
  category: z.enum(["Driver", "Rider"]),
  firstName: z.string().trim().min(2).max(60),
  lastName: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  whatsappPhone: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine(
      (value) => /^(?:\+?[1-9]\d{7,14}|0\d{7,14})$/.test(value),
      "Enter a valid WhatsApp phone number.",
    ),
  vehicleAccess: z.enum(DRIVER_VEHICLE_ACCESS_OPTIONS).optional(),
  referralCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^CR[A-Z0-9]{8,14}$/, "Enter a valid referral code.")
    .optional()
    .or(z.literal(""))
    .transform((value) => value || undefined),
}).superRefine((value, context) => {
  if (value.category === "Driver" && !value.vehicleAccess) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Choose whether you have a vehicle or need one from our partner ventures.",
      path: ["vehicleAccess"],
    });
  }
});

export const waitlistLoginSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
});
