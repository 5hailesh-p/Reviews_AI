import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, "Password must be 8 Character long")
    .max(15, "Too Long Password use short")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),

});
export type LoginFormtype = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, "Password must be 8 Character long")
    .max(15, "Too Long Password use short")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),
  business_name: z.string().min(3).max(30),
  full_name: z.string().min(2).max(30),
  // category: z.string().min(2).max(30), 
});

export type registerFormType = z.infer<typeof registerSchema>;


const MAX_FILE_SIZE = 300 * 1024; // 300kB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];


export const profileFromSchema = z.object({
  id: z.number(),
  name: z.string().min(2).max(30),
  slug: z.string().min(2).max(30),
  category: z.string().min(2).max(30),
  services: z.string().min(2).max(200),
  description: z.string().min(2).max(500),
  google_review_url: z.httpUrl(),
  logo: z.preprocess(
    (value) => {
      if (value === null || value === "") {
        return undefined;
      }
      return value;
    },
    z.instanceof(File)
      .refine(
        (file) => file.size > 0,
        "File cannot be empty."
      )
      .refine(
        (file) => file.size <= MAX_FILE_SIZE,
        "Max file size is 300KB."
      )
      .refine(
        (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
        "Only JPG, JPEG, PNG and WEBP formats are supported."
      )
      .optional()
  ),
  owner_name: z.string().min(2).max(30),
  email: z.email(),
  review_page_url: z.string(),
});

export type profileFromType = z.input<typeof profileFromSchema>;
export type profileFromOutput = z.output<typeof profileFromSchema>;

