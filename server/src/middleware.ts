import type { Request, Response, NextFunction } from "express";
import type { AppError } from "./Error.ts";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) {
  if ("statusCode" in err && "code" in err) {
    const appError = err as AppError;
    return res.status(appError.statusCode).json({
      error: {
        message: appError.message,
        code: appError.code,
        ...(appError.details ? { details: appError.details } : {}),
      },
    });
  }
  return res.status(500).json({
    error: {
      message: "Internal server error",
      code: "INTERNAL_ERROR",
    },
  });
}
