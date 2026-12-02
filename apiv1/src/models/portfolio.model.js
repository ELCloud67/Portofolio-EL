/**
 * MODEL PORTFOLIO
 * ----------------
 * Bertugas bicara ke SQLite:
 * - buat tabel jika belum ada (ensurePortfolioSchema)
 * - isi data awal jika kosong (seedPortfolioIfEmpty)
 * - CRUD settings, skills, projects, services, testimonials, messages
 *
 * Controller tidak boleh tulis SQL langsung.
 * Alur: route → controller → service → model → database
 */

import db from "../config/database.js";

function tableColumns(tableName) {
  return db.prepare(`PRAGMA table_info(${tableName})`).all().map((column) => column.name);
}

function ensureColumn(tableName, columnName, definition) {
  if (!tableColumns(tableName).includes(columnName)) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
}

function parseJson(value, fallback) {
  if (value == null || value === "") {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function ensurePortfolioSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      brand_json TEXT NOT NULL DEFAULT '{}',
      nav_links_json TEXT NOT NULL DEFAULT '[]',
      socials_json TEXT NOT NULL DEFAULT '[]',
      hero_json TEXT NOT NULL DEFAULT '{}',
      about_json TEXT NOT NULL DEFAULT '{}',
      contact_json TEXT NOT NULL DEFAULT '{}',
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS profiles(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      title TEXT,
      bio TEXT,
      hero_image_url TEXT,
      resume_url TEXT
    );

    CREATE TABLE IF NOT EXISTS skills(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT,
      icon_name TEXT,
      order_index INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      skills_list TEXT,
      image_url TEXT,
      demo_url TEXT,
      repo_url TEXT,
      is_featured BOOLEAN DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS services(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      icon_name TEXT,
      order_index INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS testimonials(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      client_role TEXT,
      company TEXT,
      content TEXT
    );

    CREATE TABLE IF NOT EXISTS messages(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      is_read BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  ensureColumn("projects", "year", "TEXT");
  ensureColumn("projects", "problem", "TEXT");
  ensureColumn("projects", "solution", "TEXT");
  ensureColumn("projects", "image_label", "TEXT");
  ensureColumn("projects", "order_index", "INTEGER DEFAULT 0");
  ensureColumn("services", "price", "TEXT");
  ensureColumn("testimonials", "photo_label", "TEXT");
  ensureColumn("testimonials", "order_index", "INTEGER DEFAULT 0");
}

const seedData = {
  brand: { name: "Ali Akbar", href: "#home" },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Layanan", href: "#services" },
    { label: "Kontak", href: "#contact" },
    { label: "Login", href: "/login" },
  ],
  socials: [
    { type: "github", href: "https://github.com/", label: "GitHub" },
    { type: "linkedin", href: "https://linkedin.com/", label: "LinkedIn" },
    { type: "instagram", href: "https://instagram.com/", label: "Instagram" },
  ],
  hero: {
    name: "Ali Akbar",
    title: "Frontend Developer & UI Designer",
    value: "Saya bikin website cepat, rapi, dan bikin bisnis naik.",
    photo: { src: "", alt: "Ali Akbar", label: "Foto profil" },
    primaryCta: { label: "Lihat Portofolio", href: "#projects" },
    secondaryCta: { label: "Hubungi Saya", href: "#contact" },
  },
  about: {
    paragraphs: [
      "Saya Frontend Developer dari Makassar dengan pengalaman membangun website untuk UMKM dan startup. Fokus saya: tampilan rapi, performa cepat, dan pengalaman user yang enak dipakai.",
      "Sehari-hari saya kerja dengan React, Tailwind CSS, dan Figma — dari wireframe sampai deploy. Saya terbiasa kolaborasi dengan founder yang butuh hasil jelas dalam waktu singkat.",
      "Saya percaya website bagus bukan cuma indah, tapi juga membantu bisnis dapat pelanggan. Itu yang saya kejar di setiap project.",
    ],
    skills: ["React", "Tailwind", "Figma"],
    personality:
      "Saya suka bikin animasi micro-interaction yang halus — detail kecil yang bikin produk terasa premium.",
    cvHref: "#",
  },
  contact: {
    whatsapp: "https://wa.me/6281234567890",
    whatsappLabel: "+62 812-3456-7890",
    email: "aliakbar@example.com",
    location: "Makassar, Indonesia",
  },
  skills: [
    { name: "HTML", category: "Frontend", icon_name: "file-code-2", order_index: 1 },
    { name: "CSS", category: "Frontend", icon_name: "code-2", order_index: 2 },
    { name: "JavaScript", category: "Frontend", icon_name: "braces", order_index: 3 },
    { name: "React", category: "Frontend", icon_name: "atom", order_index: 4 },
    { name: "Tailwind", category: "Frontend", icon_name: "wind", order_index: 5 },
    { name: "Next.js", category: "Backend", icon_name: "server", order_index: 1 },
    { name: "Git", category: "Tools", icon_name: "git-branch", order_index: 1 },
    { name: "Podman", category: "Tools", icon_name: "box", order_index: 2 },
    { name: "Figma", category: "Tools", icon_name: "layout", order_index: 3 },
    { name: "Cursor", category: "AI Tools", icon_name: "sparkles", order_index: 1 },
    { name: "ChatGPT", category: "AI Tools", icon_name: "wrench", order_index: 2 },
  ],
  projects: [
    {
      title: "Toko UMKM Digital",
      slug: "toko-umkm-digital",
      year: "2025",
      problem: "Toko offline susah jangkau pelanggan online dan website lama lambat.",
      solution: "Bikin web toko modern; load ~2× lebih cepat dan checkout lebih sederhana.",
      skills_list: ["React", "Tailwind", "Stripe"],
      image_label: "Thumbnail project: Toko UMKM (16:9)",
      demo_url: "#",
      repo_url: "https://github.com/",
      order_index: 1,
    },
    {
      title: "Dashboard Analytics",
      slug: "dashboard-analytics",
      year: "2025",
      problem: "Tim susah baca data penjualan karena laporan masih di spreadsheet.",
      solution: "Dashboard interaktif dengan filter & chart yang mudah dipahami non-teknis.",
      skills_list: ["React", "Recharts", "Tailwind"],
      image_label: "Thumbnail project: Dashboard (16:9)",
      demo_url: "#",
      repo_url: "https://github.com/",
      order_index: 2,
    },
    {
      title: "Landing Page Klinik",
      slug: "landing-page-klinik",
      year: "2024",
      problem: "Klinik butuh kepercayaan online tapi belum punya website profesional.",
      solution: "Landing page mobile-first + form booking; inquiry naik dalam 2 minggu.",
      skills_list: ["Next.js", "Tailwind", "DaisyUI"],
      image_label: "Thumbnail project: Klinik (16:9)",
      demo_url: "#",
      repo_url: "https://github.com/",
      order_index: 3,
    },
    {
      title: "Portfolio Kit",
      slug: "portfolio-kit",
      year: "2026",
      problem: "Freelancer butuh template portofolio yang reusable dan cepat di-custom.",
      solution: "Komponen SPA siap props: ganti data, layout tetap konsisten.",
      skills_list: ["React", "Motion", "DaisyUI"],
      image_label: "Thumbnail project: Portfolio Kit (16:9)",
      demo_url: "#",
      repo_url: "https://github.com/",
      order_index: 4,
    },
  ],
  services: [
    {
      title: "Web Development",
      description: "Website / web app cepat, responsif, dan siap deploy.",
      price: "Rp 2jt",
      icon_name: "code-2",
      order_index: 1,
    },
    {
      title: "UI/UX Design",
      description: "Desain antarmuka yang jelas, rapi, dan nyaman dipakai.",
      price: "Rp 1,5jt",
      icon_name: "palette",
      order_index: 2,
    },
    {
      title: "Deploy & Maintenance",
      description: "Setup hosting, update fitur kecil, dan pantau performa.",
      price: "Rp 500rb/bln",
      icon_name: "rocket",
      order_index: 3,
    },
  ],
  testimonials: [
    {
      client_name: "Pak Andi",
      client_role: "Owner Toko ABC",
      company: "",
      content:
        "Ali kerjanya cepat dan komunikasinya enak. Website toko kami jadi lebih profesional.",
      photo_label: "Foto",
      order_index: 1,
    },
    {
      client_name: "Sari Dewi",
      client_role: "Product Manager",
      company: "",
      content:
        "Detail animasinya halus. Dashboard yang dibuat mudah dipakai tim non-teknis.",
      photo_label: "Foto",
      order_index: 2,
    },
  ],
};

export function seedPortfolioIfEmpty() {
  const settings = db.prepare("SELECT id FROM site_settings WHERE id = 1").get();
  const projectCount = db.prepare("SELECT COUNT(*) AS count FROM projects").get().count;

  if (!settings) {
    db.prepare(
      `INSERT INTO site_settings (
        id, brand_json, nav_links_json, socials_json, hero_json, about_json, contact_json, updated_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, datetime('now'))`,
    ).run(
      JSON.stringify(seedData.brand),
      JSON.stringify(seedData.navLinks),
      JSON.stringify(seedData.socials),
      JSON.stringify(seedData.hero),
      JSON.stringify(seedData.about),
      JSON.stringify(seedData.contact),
    );
  }

  if (projectCount === 0) {
    const insertSkill = db.prepare(
      `INSERT INTO skills (name, category, icon_name, order_index)
       VALUES (@name, @category, @icon_name, @order_index)`,
    );
    const insertProject = db.prepare(
      `INSERT INTO projects (
        title, slug, year, problem, solution, skills_list, image_label, image_url, demo_url, repo_url, order_index, is_featured
      ) VALUES (
        @title, @slug, @year, @problem, @solution, @skills_list, @image_label, '', @demo_url, @repo_url, @order_index, 0
      )`,
    );
    const insertService = db.prepare(
      `INSERT INTO services (title, description, price, icon_name, order_index)
       VALUES (@title, @description, @price, @icon_name, @order_index)`,
    );
    const insertTestimonial = db.prepare(
      `INSERT INTO testimonials (client_name, client_role, company, content, photo_label, order_index)
       VALUES (@client_name, @client_role, @company, @content, @photo_label, @order_index)`,
    );

    const seedAll = db.transaction(() => {
      for (const skill of seedData.skills) {
        insertSkill.run(skill);
      }

      for (const project of seedData.projects) {
        insertProject.run({
          ...project,
          skills_list: JSON.stringify(project.skills_list),
        });
      }

      for (const service of seedData.services) {
        insertService.run(service);
      }

      for (const testimonial of seedData.testimonials) {
        insertTestimonial.run(testimonial);
      }
    });

    seedAll();
  }
}

export function getSettings() {
  const row = db.prepare("SELECT * FROM site_settings WHERE id = 1").get();

  if (!row) {
    return {
      brand: {},
      navLinks: [],
      socials: [],
      hero: {},
      about: {},
      contact: {},
    };
  }

  return {
    brand: parseJson(row.brand_json, {}),
    navLinks: parseJson(row.nav_links_json, []),
    socials: parseJson(row.socials_json, []),
    hero: parseJson(row.hero_json, {}),
    about: parseJson(row.about_json, {}),
    contact: parseJson(row.contact_json, {}),
  };
}

export function updateSettingsSection(section, value) {
  const columnMap = {
    brand: "brand_json",
    navLinks: "nav_links_json",
    socials: "socials_json",
    hero: "hero_json",
    about: "about_json",
    contact: "contact_json",
  };

  const column = columnMap[section];

  if (!column) {
    return null;
  }

  db.prepare(
    `UPDATE site_settings
     SET ${column} = ?, updated_at = datetime('now')
     WHERE id = 1`,
  ).run(JSON.stringify(value));

  return getSettings()[section];
}

export function listSkills() {
  return db
    .prepare(
      `SELECT id, name, category, icon_name AS icon, order_index
       FROM skills
       ORDER BY category ASC, order_index ASC, id ASC`,
    )
    .all();
}

export function findSkillById(id) {
  return db
    .prepare(
      `SELECT id, name, category, icon_name AS icon, order_index
       FROM skills WHERE id = ?`,
    )
    .get(id);
}

export function createSkill(payload) {
  const result = db
    .prepare(
      `INSERT INTO skills (name, category, icon_name, order_index)
       VALUES (?, ?, ?, ?)`,
    )
    .run(
      payload.name,
      payload.category ?? "General",
      payload.icon ?? payload.icon_name ?? "code-2",
      payload.order_index ?? 0,
    );

  return findSkillById(result.lastInsertRowid);
}

export function updateSkill(id, payload) {
  const existing = findSkillById(id);

  if (!existing) {
    return null;
  }

  db.prepare(
    `UPDATE skills
     SET name = ?, category = ?, icon_name = ?, order_index = ?
     WHERE id = ?`,
  ).run(
    payload.name ?? existing.name,
    payload.category ?? existing.category,
    payload.icon ?? payload.icon_name ?? existing.icon,
    payload.order_index ?? existing.order_index,
    id,
  );

  return findSkillById(id);
}

export function deleteSkill(id) {
  return db.prepare("DELETE FROM skills WHERE id = ?").run(id).changes > 0;
}

function mapProject(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    year: row.year ?? "",
    problem: row.problem ?? "",
    solution: row.solution ?? row.description ?? "",
    tech: parseJson(row.skills_list, []),
    image: {
      src: row.image_url || "",
      label: row.image_label || row.title,
    },
    demoHref: row.demo_url || "#",
    githubHref: row.repo_url || "#",
    order_index: row.order_index ?? 0,
    is_featured: Boolean(row.is_featured),
  };
}

export function listProjects() {
  return db
    .prepare(
      `SELECT *
       FROM projects
       ORDER BY order_index ASC, id ASC`,
    )
    .all()
    .map(mapProject);
}

export function findProjectById(id) {
  return mapProject(db.prepare("SELECT * FROM projects WHERE id = ?").get(id));
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function createProject(payload) {
  const slug = payload.slug || slugify(payload.title);
  const result = db
    .prepare(
      `INSERT INTO projects (
        title, slug, year, problem, solution, description, skills_list,
        image_url, image_label, demo_url, repo_url, order_index, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      payload.title,
      slug,
      payload.year ?? "",
      payload.problem ?? "",
      payload.solution ?? "",
      payload.solution ?? payload.description ?? "",
      JSON.stringify(payload.tech ?? payload.skills_list ?? []),
      payload.image?.src ?? payload.image_url ?? "",
      payload.image?.label ?? payload.image_label ?? payload.title,
      payload.demoHref ?? payload.demo_url ?? "#",
      payload.githubHref ?? payload.repo_url ?? "#",
      payload.order_index ?? 0,
      payload.is_featured ? 1 : 0,
    );

  return findProjectById(result.lastInsertRowid);
}

export function updateProject(id, payload) {
  const existing = findProjectById(id);

  if (!existing) {
    return null;
  }

  db.prepare(
    `UPDATE projects
     SET title = ?, slug = ?, year = ?, problem = ?, solution = ?, description = ?,
         skills_list = ?, image_url = ?, image_label = ?, demo_url = ?, repo_url = ?,
         order_index = ?, is_featured = ?
     WHERE id = ?`,
  ).run(
    payload.title ?? existing.title,
    payload.slug ?? existing.slug,
    payload.year ?? existing.year,
    payload.problem ?? existing.problem,
    payload.solution ?? existing.solution,
    payload.solution ?? payload.description ?? existing.solution,
    JSON.stringify(payload.tech ?? payload.skills_list ?? existing.tech),
    payload.image?.src ?? payload.image_url ?? existing.image.src,
    payload.image?.label ?? payload.image_label ?? existing.image.label,
    payload.demoHref ?? payload.demo_url ?? existing.demoHref,
    payload.githubHref ?? payload.repo_url ?? existing.githubHref,
    payload.order_index ?? existing.order_index,
    (payload.is_featured ?? existing.is_featured) ? 1 : 0,
    id,
  );

  return findProjectById(id);
}

export function deleteProject(id) {
  return db.prepare("DELETE FROM projects WHERE id = ?").run(id).changes > 0;
}

function mapService(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description ?? "",
    price: row.price ?? "",
    icon: row.icon_name ?? "code-2",
    order_index: row.order_index ?? 0,
  };
}

export function listServices() {
  return db
    .prepare(
      `SELECT *
       FROM services
       ORDER BY order_index ASC, id ASC`,
    )
    .all()
    .map(mapService);
}

export function findServiceById(id) {
  return mapService(db.prepare("SELECT * FROM services WHERE id = ?").get(id));
}

export function createService(payload) {
  const result = db
    .prepare(
      `INSERT INTO services (title, description, price, icon_name, order_index)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(
      payload.title,
      payload.description ?? "",
      payload.price ?? "",
      payload.icon ?? payload.icon_name ?? "code-2",
      payload.order_index ?? 0,
    );

  return findServiceById(result.lastInsertRowid);
}

export function updateService(id, payload) {
  const existing = findServiceById(id);

  if (!existing) {
    return null;
  }

  db.prepare(
    `UPDATE services
     SET title = ?, description = ?, price = ?, icon_name = ?, order_index = ?
     WHERE id = ?`,
  ).run(
    payload.title ?? existing.title,
    payload.description ?? existing.description,
    payload.price ?? existing.price,
    payload.icon ?? payload.icon_name ?? existing.icon,
    payload.order_index ?? existing.order_index,
    id,
  );

  return findServiceById(id);
}

export function deleteService(id) {
  return db.prepare("DELETE FROM services WHERE id = ?").run(id).changes > 0;
}

function mapTestimonial(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    quote: row.content ?? "",
    name: row.client_name,
    role: row.client_role ?? "",
    company: row.company ?? "",
    photo: { label: row.photo_label || "Foto" },
    order_index: row.order_index ?? 0,
  };
}

export function listTestimonials() {
  return db
    .prepare(
      `SELECT *
       FROM testimonials
       ORDER BY order_index ASC, id ASC`,
    )
    .all()
    .map(mapTestimonial);
}

export function findTestimonialById(id) {
  return mapTestimonial(
    db.prepare("SELECT * FROM testimonials WHERE id = ?").get(id),
  );
}

export function createTestimonial(payload) {
  const result = db
    .prepare(
      `INSERT INTO testimonials (client_name, client_role, company, content, photo_label, order_index)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
    .run(
      payload.name ?? payload.client_name,
      payload.role ?? payload.client_role ?? "",
      payload.company ?? "",
      payload.quote ?? payload.content ?? "",
      payload.photo?.label ?? payload.photo_label ?? "Foto",
      payload.order_index ?? 0,
    );

  return findTestimonialById(result.lastInsertRowid);
}

export function updateTestimonial(id, payload) {
  const existing = findTestimonialById(id);

  if (!existing) {
    return null;
  }

  db.prepare(
    `UPDATE testimonials
     SET client_name = ?, client_role = ?, company = ?, content = ?, photo_label = ?, order_index = ?
     WHERE id = ?`,
  ).run(
    payload.name ?? payload.client_name ?? existing.name,
    payload.role ?? payload.client_role ?? existing.role,
    payload.company ?? existing.company,
    payload.quote ?? payload.content ?? existing.quote,
    payload.photo?.label ?? payload.photo_label ?? existing.photo.label,
    payload.order_index ?? existing.order_index,
    id,
  );

  return findTestimonialById(id);
}

export function deleteTestimonial(id) {
  return db.prepare("DELETE FROM testimonials WHERE id = ?").run(id).changes > 0;
}

export function listMessages() {
  return db
    .prepare(
      `SELECT id, sender_name, sender_email, subject, message, is_read, created_at
       FROM messages
       ORDER BY created_at DESC, id DESC`,
    )
    .all();
}

export function createMessage(payload) {
  const result = db
    .prepare(
      `INSERT INTO messages (sender_name, sender_email, subject, message)
       VALUES (?, ?, ?, ?)`,
    )
    .run(
      payload.sender_name,
      payload.sender_email,
      payload.subject ?? "",
      payload.message,
    );

  return db
    .prepare(
      `SELECT id, sender_name, sender_email, subject, message, is_read, created_at
       FROM messages WHERE id = ?`,
    )
    .get(result.lastInsertRowid);
}

export function deleteMessage(id) {
  return db.prepare("DELETE FROM messages WHERE id = ?").run(id).changes > 0;
}
