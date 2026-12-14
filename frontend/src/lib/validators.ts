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
