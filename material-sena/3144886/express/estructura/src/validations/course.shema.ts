import { z } from "zod";

export const CourseSchema = z.object({
    code: z.string().min(2, "El código es obligatorio"),
    name: z.string().min(2, "El nombre es obligatorio"),
    capacity: z.number().int().positive("La capacidad debe ser positiva")
});

export const CourseUpdateSchema = CourseSchema.partial();
