import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const corsOrigin = process.env.CORS_ORIGIN;

if (!corsOrigin) {
  throw new Error("CORS_ORIGIN is not set");
}

// Beberapa origin dipisah koma. Nilai * tetap berarti semua origin.
const corsOrigins = corsOrigin
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (corsOrigins.length === 0) {
  throw new Error("CORS_ORIGIN is not set");
}

const allowAnyOrigin = corsOrigins.includes("*");

if (allowAnyOrigin && corsOrigins.length > 1) {
  throw new Error("CORS_ORIGIN cannot mix * with specific origins");
}

// Credentials tidak dipakai bersama nilai *.
const corsMiddleware = cors({
  origin: allowAnyOrigin ? "*" : corsOrigins,
  credentials: !allowAnyOrigin,
});

export default corsMiddleware;
