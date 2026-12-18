// class AppError extends Error {

// }
export interface AppError extends Error {
  statusCode: number;
  code: string;
  details?: unknown;
}



export class CustomError extends Error {
  public statusCode: number;
  public code: string;
  constructor(
    message = "Internal Error",
    statusCode = 500,
    code = "INTERNAL_ERROR",
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export class NotFoundError extends Error implements AppError {
  statusCode = 404;
  code = "NOT_FOUND";
  constructor(message = "Resource not found") {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ValidationError extends Error implements AppError {
  statusCode = 400;
  code = "VALIDATION_ERROR";
  details: unknown;
  constructor(message = "Validation failed", details?: unknown) {
    super(message);
    this.name = "ValidationError";
    this.details = details;
  }
}
