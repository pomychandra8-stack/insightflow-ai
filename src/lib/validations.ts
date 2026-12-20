import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const itemSchema = z.object({
  name: z.string().min(2, "Name is required"),
  category: z.enum(["Electronics", "Apparel", "Home", "SaaS"]),
  status: z.enum(["Active", "Pending", "Archived"]),
  revenue: z.coerce.number().min(0, "Revenue must be 0 or higher"),
});

export const chatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty").max(1000),
});