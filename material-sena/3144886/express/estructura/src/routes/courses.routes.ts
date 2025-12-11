import { Router } from "express";
import {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
} from "../controllers/courses.controller";

import { validateSchema } from "../middlewares/validate-zod.middleware";
import { CourseSchema, CourseUpdateSchema } from "../validations/course.shema"; 

const router = Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.post("/", validateSchema(CourseSchema), createCourse);
router.put("/:id", validateSchema(CourseUpdateSchema), updateCourse);
router.delete("/:id", deleteCourse);

export default router;
