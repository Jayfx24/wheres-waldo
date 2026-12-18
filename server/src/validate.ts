import type { Request, Response, NextFunction } from "express";
import z from "zod";
import { ValidationError } from "./Error.ts";

export function validate(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const body = req.body;
      const validatedBody = schema.parse(req.body);
      console.log({ body, validatedBody });
      req.body = validatedBody as Request["body"];

      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error(z.treeifyError(error));
        throw new ValidationError("Validation failed", z.flattenError(error));
        // return res.status(400).json({
        //   error: "Validation failed",
        //   details: z.flattenError(error),
        // });
      }
    }
  };
}
