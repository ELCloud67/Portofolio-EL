import fs from "fs";
import path from "path";
import multer from "multer";
import { fileURLToPath } from "url";
import ApiError from "../utils/apiError.js";

// Folder penyimpanan file (sejajar dengan package.json).
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const uploadsDir = path.join(__dirname, "../../uploads");

// Pastikan folder ada sebelum multer menulis file.
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Hanya izinkan tipe gambar umum.
const allowedMime = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const storage = multer.diskStorage({
  destination(_req, _file, callback) {
    callback(null, uploadsDir);
  },
  // Nama unik agar tidak saling menimpa.
  filename(_req, file, callback) {
    const ext = path.extname(file.originalname).toLowerCase() || ".jpg";
    const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)
      ? ext
      : ".jpg";
    callback(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${safeExt}`);
  },
});

function fileFilter(_req, file, callback) {
  if (!allowedMime.has(file.mimetype)) {
    return callback(new ApiError("Hanya file gambar (jpg, png, webp, gif)", 400));
  }
  callback(null, true);
}

// Field form-data yang dikirim frontend: "image"
export const uploadImage = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB
  },
}).single("image");
