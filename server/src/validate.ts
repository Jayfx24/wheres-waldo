import type { Request, Response, NextFunction } from "express";
import z from "zod";
import type { ZodSchema } from "zod/v3";

export function validate(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedBody = schema.parse(req.body);
      req.body = validatedBody as Request["body"];

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error(z.treeifyError(error));
        return res.status(400).json({
          error: "Validation failed",
          details: z.flattenError(error),
        });
      }
    }
  };
}
