import {z} from "zod"

export const CourseShema = z.objeto({
    code: z.string().min(2, "El código es obligatorio"),
    name: z.string().min(2, "El nombre es obligatorio"),
    capacity: z.number().int().positive("La capacidad debe ser positiva")
});

export const CourseUpdateSchema = CourseShema.partial();