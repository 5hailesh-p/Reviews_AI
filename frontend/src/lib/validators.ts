import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, "Password must be 8 Character long")
    .max(15, "Too Long Password use short"),
    
});
export type LoginFormtype = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, "Password must be 8 Character long")
    .max(15, "Too Long Password use short"),
  business_name: z.string().min(3).max(30),
  name: z.string().min(2).max(30),
  category: z.string().min(2).max(30),
  google_review_url: z.httpUrl(),
});

export type registerFormType = z.infer<typeof registerSchema>;
