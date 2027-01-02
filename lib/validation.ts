import { z } from "zod";

export const TRAVEL_SERVICE_TYPES = [
  "Flight booking",
  "Visa assistance",
  "Hotel reservation",
  "Tour package",
  "Other",
] as const;

export const travelEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please enter a phone or WhatsApp number.").max(40),
  serviceType: z.enum(TRAVEL_SERVICE_TYPES, {
    errorMap: () => ({ message: "Please select a service type." }),
  }),
  departureLocation: z.string().trim().max(120).optional().default(""),
  destination: z.string().trim().min(2, "Please enter your destination.").max(120),
  departureDate: z.string().trim().min(1, "Please select a preferred departure date."),
  returnDate: z.string().trim().optional().default(""),
  travellers: z.coerce
    .number()
    .int()
    .min(1, "At least 1 traveller is required.")
    .max(50, "For groups over 50, please note it in the message."),
  message: z.string().trim().max(2000).optional().default(""),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent so our team can respond to your enquiry.",
    }),
  }),
});

export type TravelEnquiryInput = z.infer<typeof travelEnquirySchema>;

export const STUDY_LEVELS = [
  "Undergraduate (Bachelor's)",
  "Postgraduate (Master's)",
  "Doctoral (PhD)",
  "Language / Foundation",
  "Short Course / Other",
] as const;

export const studentApplicationSchema = z.object({
  // Step 1: Personal information
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(40),
  countryOfResidence: z
    .string()
    .trim()
    .min(2, "Please enter your country of residence.")
    .max(100),

  // Step 2: Academic background
  latestQualification: z
    .string()
    .trim()
    .min(2, "Please enter your latest qualification.")
    .max(160),
  institutionName: z
    .string()
    .trim()
    .min(2, "Please enter your school or university name.")
    .max(160),
  graduationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Please enter a 4-digit year (e.g. 2025)."),
  academicResult: z.string().trim().max(120).optional().default(""),

  // Step 3: Study preferences
  studyLevel: z.enum(STUDY_LEVELS, {
    errorMap: () => ({ message: "Please select an intended study level." }),
  }),
  fieldOfStudy: z
    .string()
    .trim()
    .min(2, "Please enter your intended field or programme.")
    .max(160),
  preferredInstitution: z.string().trim().max(160).optional().default(""),
  intendedIntake: z
    .string()
    .trim()
    .min(2, "Please enter your intended intake (e.g. September 2027).")
    .max(80),

  // Step 4: Supporting information
  message: z.string().trim().max(2500).optional().default(""),

  // Step 5: Consent
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge the privacy notice and consent to proceed.",
    }),
  }),
});

export type StudentApplicationInput = z.infer<typeof studentApplicationSchema>;

export const contactEnquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  topic: z.enum(["Education Consultancy", "Travel Agency", "General Enquiry"], {
    errorMap: () => ({ message: "Please choose an enquiry topic." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short message (at least 10 characters).")
    .max(2000),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm consent to be contacted regarding your message.",
    }),
  }),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
