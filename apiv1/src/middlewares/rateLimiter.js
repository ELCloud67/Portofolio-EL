import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

// Dibaca di sini karena file ini bisa diimpor sebelum app.js memanggil dotenv.
dotenv.config();

// RATE_LIMIT_WINDOW di .env ditulis dalam menit, misalnya 15.
const windowMinutes = Number(process.env.RATE_LIMIT_WINDOW);
const maxRequests = Number(process.env.RATE_LIMIT_MAX);
const message = process.env.RATE_LIMIT_MESSAGE;

if (!Number.isFinite(windowMinutes) || windowMinutes <= 0) {
  throw new Error("RATE_LIMIT_WINDOW is not set");
}

if (!Number.isFinite(maxRequests) || maxRequests <= 0) {
  throw new Error("RATE_LIMIT_MAX is not set");
}

if (!message) {
  throw new Error("RATE_LIMIT_MESSAGE is not set");
}

// Membatasi jumlah permintaan per alamat IP agar endpoint tidak bisa di-spam.
const rateLimiter = rateLimit({
  windowMs: windowMinutes * 60 * 1000,
  limit: maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.path === "/health",
  message: {
    success: false,
    message,
  },
});

export default rateLimiter;
