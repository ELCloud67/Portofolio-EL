import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import ApiError from "../utils/apiError.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import {
  findByEmail,
  findById,
  findPasswordHashById,
  findSessionById,
  setRememberToken,
  updatePassword,
  updateProfile as updateProfileFields,
} from "../models/users.model.js";

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;
const jwtExpiration = process.env.JWT_EXPIRATION;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is not set");
}

if (!jwtExpiration) {
  throw new Error("JWT_EXPIRATION is not set");
}

// Mengubah "7d" menjadi milidetik untuk masa berlaku cookie.
function expirationToMs(value) {
  const match = /^(\d+)([smhd])$/.exec(value);

  if (!match) {
    throw new Error("JWT_EXPIRATION is invalid");
  }

  const amount = Number(match[1]);
  const units = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 };

  return amount * units[match[2]];
}

// Cookie lintas origin (frontend 5173, API 5001) memakai SameSite=None dan Secure.
const authCookie = {
  name: "token",
  options: {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
    maxAge: expirationToMs(jwtExpiration),
  },
};

export function getAuthCookie() {
  return authCookie;
}

// Dipakai saat email tidak ketemu, supaya waktu respons tetap mirip dengan password yang salah.
const dummyPasswordHash = bcrypt.hashSync("dummy-password", 10);

// Mencocokkan password, lalu membuat JWT. Query tabel users ada di model.
export async function login(email, password) {
  const user = findByEmail(email);

  const passwordHash = user?.password ?? dummyPasswordHash;
  let passwordMatches = false;

  try {
    passwordMatches = await comparePassword(password, passwordHash);
  } catch {
    passwordMatches = false;
  }

  if (!user || !passwordMatches) {
    throw new ApiError("Email atau password salah", 401);
  }

  // Sid baru menggantikan sesi sebelumnya, lalu disimpan di token.
  const sid = randomBytes(32).toString("hex");
  setRememberToken(user.id, sid);

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      sid,
    },
    jwtSecret,
    { expiresIn: jwtExpiration },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}

// Menolak token yang sudah logout atau yang dibuat sebelum sesi disimpan.
export function assertActiveSession(decoded) {
  const session = findSessionById(decoded.id);

  if (!decoded.sid || session?.remember_token !== decoded.sid) {
    throw new ApiError("Token tidak valid", 401);
  }
}

// Menghapus sid di database sehingga token yang sama tidak bisa dipakai lagi.
export function logout(token) {
  if (!token) {
    return;
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    setRememberToken(decoded.id, null);
  } catch {
    // Cookie tetap dihapus meskipun token sudah tidak berlaku.
  }
}

// Data profil untuk user yang token-nya sudah diperiksa.
export function getUserInfo(userId) {
  const user = findById(userId);

  if (!user) {
    throw new ApiError("User tidak ditemukan", 404);
  }

  return user;
}


// Ubah nama & email, dan opsional ganti password.
export async function updateProfile(userId, { name, email, currentPassword, newPassword }) {
  const user = findById(userId);

  if (!user) {
    throw new ApiError("User tidak ditemukan", 404);
  }

  if (email !== user.email) {
    const existing = findByEmail(email);

    if (existing && existing.id !== userId) {
      throw new ApiError("Email sudah dipakai", 409);
    }
  }

  if (newPassword) {
    const row = findPasswordHashById(userId);
    const ok = await comparePassword(currentPassword || "", row?.password || "");

    if (!ok) {
      throw new ApiError("Password saat ini salah", 400);
    }

    const passwordHash = await hashPassword(newPassword);
    updatePassword(userId, passwordHash);
  }

  return updateProfileFields(userId, { name, email });
}
