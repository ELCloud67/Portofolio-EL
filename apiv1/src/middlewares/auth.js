import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import ApiError from "../utils/apiError.js";
import { assertActiveSession, getAuthCookie } from "../services/auth.services.js";

// Dibaca di sini karena middleware ini bisa diimpor sebelum app.js memanggil dotenv.
dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is not set");
}

// Memastikan permintaan membawa JWT yang masih berlaku sebelum route dilanjutkan.
export function verifyToken(req, _res, next) {
  const authHeader = req.headers.authorization;
  const cookieToken = req.cookies?.[getAuthCookie().name];
  let token;

  // Header Authorization dipakai Postman. Cookie dipakai browser setelah login.
  if (authHeader?.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (cookieToken) {
    token = cookieToken;
  }

  if (!token) {
    return next(new ApiError("Token dibutuhkan", 401));
  }

  try {
    // verify melempar error jika tanda tangan salah atau token sudah kedaluwarsa.
    const decoded = jwt.verify(token, jwtSecret);
    assertActiveSession(decoded);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(new ApiError("Token kedaluwarsa", 401));
    }

    next(new ApiError("Token tidak valid", 401));
  }
}
