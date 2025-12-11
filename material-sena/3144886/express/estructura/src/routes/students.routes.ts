import { Router } from "express";
import {
    createStudent,
    deleteStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
} from "../controllers/students.controller";

import { validateSchema } from "../middlewares/validate-zod.middleware";
import { StudentSchema, StudentUpdateSchema } from "../validations/student.schema.ts";

const router = Router();

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", validateSchema(StudentSchema), createStudent);
router.put("/:id", validateSchema(StudentUpdateSchema), updateStudent);
router.delete("/:id", deleteStudent);

export default router;
