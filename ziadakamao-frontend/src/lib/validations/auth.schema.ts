import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Valid email enter karein'),
  password: z.string().min(1, 'Password required hai'),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Naam kam se kam 2 characters ka hona chahiye'),
    email: z.string().email('Valid email address enter karein'),
    phone: z
      .string()
      .regex(/^\+923\d{9}$/, 'Format: +923001234567')
      .optional()
      .or(z.literal('')),
    password: z
      .string()
      .min(8, 'Password kam se kam 8 characters')
      .regex(/[A-Z]/, 'Ek capital letter chahiye')
      .regex(/[0-9]/, 'Ek number chahiye'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords match nahi kar rahe',
    path: ['confirmPassword'],
  });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
