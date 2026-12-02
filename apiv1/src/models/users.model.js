import db from "../config/database.js";

// Mengambil profil user tanpa password.
export function findById(id) {
  return db
    .prepare(
      "SELECT id, name, email, created_at, updated_at FROM users WHERE id = ?",
    )
    .get(id);
}

// Sid sesi login yang sedang berlaku. Dipakai untuk membatalkan token saat logout.
export function findSessionById(id) {
  return db
    .prepare("SELECT id, remember_token FROM users WHERE id = ?")
    .get(id);
}

export function setRememberToken(id, rememberToken) {
  db.prepare(
    "UPDATE users SET remember_token = ?, updated_at = datetime('now') WHERE id = ?",
  ).run(rememberToken, id);
}

// Mengambil satu user dari email. Password ikut diambil karena service yang mencocokkannya.
export function findByEmail(email) {
  return db
    .prepare(
      "SELECT id, name, email, password FROM users WHERE lower(email) = ?",
    )
    .get(email);
}


// Ubah nama dan email user.
export function updateProfile(id, { name, email }) {
  db.prepare(
    "UPDATE users SET name = ?, email = ?, updated_at = datetime('now') WHERE id = ?",
  ).run(name, email, id);

  return findById(id);
}


// Ambil hash password untuk dicek sebelum diganti.
export function findPasswordHashById(id) {
  return db.prepare("SELECT id, password FROM users WHERE id = ?").get(id);
}

// Simpan password baru (sudah di-hash di service).
export function updatePassword(id, passwordHash) {
  db.prepare(
    "UPDATE users SET password = ?, updated_at = datetime('now') WHERE id = ?",
  ).run(passwordHash, id);
}
