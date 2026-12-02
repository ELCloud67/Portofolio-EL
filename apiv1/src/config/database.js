import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import dotenv from "dotenv";

// Muat variabel dari file .env ke process.env sebelum database dibuka.
dotenv.config();

// Path file SQLite, misalnya ./database/mydb.db
const dbPath = process.env.DB_PATH;

// Hentikan aplikasi lebih awal jika path belum diisi di .env.
if (!dbPath) {
  throw new Error("DB_PATH is not set");
}

// Ubah path relatif menjadi path absolut dari folder tempat perintah dijalankan.
const resolvedPath = path.resolve(process.cwd(), dbPath);

// Buat folder database jika belum ada. File .db-nya dibuat oleh SQLite saat dibuka.
fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });

// Satu koneksi ini dipakai bersama oleh seluruh aplikasi Express.
const db = new Database(resolvedPath);

// WAL: baca dan tulis bisa berjalan bersamaan, lebih cocok untuk API.
db.pragma("journal_mode = WAL");

// Aktifkan foreign key. SQLite mematikannya secara default.
db.pragma("foreign_keys = ON");

// Tunggu hingga 5 detik jika database sedang dikunci, lalu gagalkan permintaan.
db.pragma("busy_timeout = 5000");

export default db;
