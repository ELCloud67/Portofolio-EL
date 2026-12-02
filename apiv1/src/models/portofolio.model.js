import db from "../config/database.js";

// Satu baris profil pemilik portofolio.
export function findProfile() {
  return db.prepare("SELECT * FROM profiles ORDER BY id ASC LIMIT 1").get();
}

export function findNavLinks() {
  return db
    .prepare(
      "SELECT id, label, href, order_index FROM nav_links ORDER BY order_index ASC, id ASC",
    )
    .all();
}

export function findSocials() {
  return db
    .prepare(
      "SELECT id, type, href, label, order_index FROM socials ORDER BY order_index ASC, id ASC",
    )
    .all();
}

export function findSkills() {
  return db
    .prepare(
      `SELECT id, name, category, icon_name, order_index
       FROM skills
       ORDER BY order_index ASC, id ASC`,
    )
    .all();
}

export function findProjects() {
  return db
    .prepare(
      `SELECT id, title, slug, year, problem, solution, skills_list,
              image_url, image_label, demo_url, repo_url, is_featured, order_index
       FROM projects
       ORDER BY order_index ASC, id ASC`,
    )
    .all();
}

export function findServices() {
  return db
    .prepare(
      `SELECT id, title, description, price, icon_name, order_index
       FROM services
       ORDER BY order_index ASC, id ASC`,
    )
    .all();
}

export function findTestimonials() {
  return db
    .prepare(
      `SELECT id, client_name, client_role, company, content, photo_url, order_index
       FROM testimonials
       ORDER BY order_index ASC, id ASC`,
    )
    .all();
}

// Menyimpan pesan dari form kontak.
export function createMessage({ senderName, senderEmail, subject, message }) {
  const result = db
    .prepare(
      `INSERT INTO messages (sender_name, sender_email, subject, message)
       VALUES (?, ?, ?, ?)`,
    )
    .run(senderName, senderEmail, subject ?? null, message);

  return db
    .prepare(
      `SELECT id, sender_name, sender_email, subject, message, is_read, created_at
       FROM messages
       WHERE id = ?`,
    )
    .get(result.lastInsertRowid);
}
