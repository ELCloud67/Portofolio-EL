import { ZodError } from "zod";
import ApiError from "../utils/apiError.js";

// Dipasang setelah semua route. Route yang tidak cocok masuk ke sini.
export function notFound(req, _res, next) {
  next(new ApiError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}

// Dipasang paling akhir. Menyatukan semua error menjadi respons JSON.
export function errorHandler(err, _req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";
  let details;

  // Error dari Zod diubah menjadi 400 beserta daftar field yang gagal.
  if (err instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    details = err.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
  } else if (err instanceof ApiError && err.details) {
    details = err.details;
  } else if (err?.name === "MulterError") {
    // Error dari multer (ukuran file, field name, dll.)
    statusCode = 400;
    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Ukuran file maksimal 2 MB";
    } else {
      message = err.message || "Upload gagal";
    }
  }

  // Di production, detail error server disembunyikan dari klien.
  if (statusCode >= 500 && process.env.NODE_ENV === "production") {
    message = "Internal server error";
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  const body = {
    success: false,
    message,
  };

  if (details) {
    body.details = details;
  }

  if (process.env.NODE_ENV !== "production" && statusCode >= 500 && err.stack) {
    body.stack = err.stack;
  }

  res.status(statusCode).json(body);
}
