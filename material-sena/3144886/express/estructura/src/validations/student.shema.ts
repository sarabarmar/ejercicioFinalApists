import { z } from "zod";

export const StudentSchema = z.object({
    firstName: z.string().min(2, "El nombre es obligatorio"),
    lastName: z.string().min(2, "El apellido es obligatorio"),
    email: z.string().email("Correo inválido")
});

export const StudentUpdateSchema = StudentSchema.partial();
