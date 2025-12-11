import { z } from "zod";

export const EnrollementSchema = z.object({
    studentId: z.number().int().positive(),
    courseId: z.number().int().positive()
});

export const EnrollementUpdateSchema = EnrollementSchema.partial();
