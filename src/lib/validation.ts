import { z } from "zod";

export const assignmentCreateSchema = z.object({
  title: z.string().min(1, "title is required"),
  course: z.string().min(1, "course is required"),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional(), // ISO string
  status: z.enum(["todo", "doing", "done"]).optional(),
});

export const assignmentUpdateSchema = assignmentCreateSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "at least one field must be provided" }
);
