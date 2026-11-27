import { z } from "zod";

const sharedFields = {
  contact_name: z.string().trim().min(2, "Enter your name.").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(40),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  program_interest: z.string().trim().min(1, "Choose a program.").max(160),
  message: z.string().trim().max(2000, "Keep your message under 2,000 characters.").optional(),
};

export const studentEnquirySchema = z.object({
  ...sharedFields,
  college: z.string().trim().min(1, "Enter your college.").max(180),
  education_level: z.string().trim().min(1, "Choose your education level.").max(80),
});

export const institutionEnquirySchema = z.object({
  ...sharedFields,
  institution_name: z.string().trim().min(1, "Enter your institution name.").max(180),
  designation: z.string().trim().min(1, "Enter your designation.").max(120),
  expected_students: z.coerce.number().int("Enter a whole number.").min(1, "Enter at least one student.").max(100000),
  preferred_timeline: z.string().trim().min(1, "Choose a preferred timeline.").max(120),
});

export type StudentEnquiry = z.infer<typeof studentEnquirySchema>;
export type InstitutionEnquiry = z.infer<typeof institutionEnquirySchema>;