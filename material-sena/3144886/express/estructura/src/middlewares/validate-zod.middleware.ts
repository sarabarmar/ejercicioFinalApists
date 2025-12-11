import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";

export const validateSchema = (schema: ZodTypeAny) =>
  (req: Request, res: Response, next: NextFunction) => {

    const result = schema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Error en validación",
            errors: result.error.issues

        });
    }

    req.body = result.data; 
    next();
};
