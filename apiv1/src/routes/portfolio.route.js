import { Router } from "express";
import { verifyToken } from "../middlewares/auth.js";
import { validate } from "../validators/validate.js";
import {
  aboutSchema,
  brandSchema,
  contactSettingsSchema,
  heroSchema,
  messageSchema,
  navLinksSchema,
  projectSchema,
  serviceSchema,
  skillSchema,
  socialsSchema,
  testimonialSchema,
} from "../validators/schemas.js";
import * as portfolioController from "../controllers/portfolio.controller.js";
import { uploadPortfolioImage } from "../controllers/upload.controller.js";
import { uploadImage } from "../middlewares/upload.js";

const router = Router();

// Schema untuk tiap bagian settings (brand, hero, about, ...).
const settingsSchemas = {
  brand: brandSchema,
  hero: heroSchema,
  about: aboutSchema,
  contact: contactSettingsSchema,
  navLinks: navLinksSchema,
  socials: socialsSchema,
};

// Middleware kecil: pilih schema sesuai nama section di URL.
function validateSettingsSection(req, res, next) {
  const schema = settingsSchemas[req.params.section];

  if (!schema) {
    return res.status(404).json({
      success: false,
      message: "Bagian settings tidak ditemukan",
    });
  }

  return validate(schema)(req, res, next);
}

// =========================
// ROUTE PUBLIK (tanpa login)
// =========================

// GET /api/portfolio  → data lengkap untuk halaman portofolio
router.get("/", portfolioController.getPortfolio);

// POST /api/portfolio/messages  → pesan dari form kontak publik
router.post("/messages", validate(messageSchema), portfolioController.createMessage);

// =========================
// ROUTE ADMIN (wajib login)
// verifyToken membaca cookie HttpOnly "token"
// =========================
router.use(verifyToken);

// Ringkasan angka di DashboardHome
router.get("/summary", portfolioController.getSummary);

// Upload gambar (FormData field name: "image")
// Hasil: { url: "/uploads/...." } — simpan url itu ke photo.src / image.src
router.post("/upload", uploadImage, uploadPortfolioImage);

// Baca / ubah satu bagian settings (brand, hero, about, contact, navLinks, socials)
router.get("/settings/:section", portfolioController.getSettingsSection);
router.put(
  "/settings/:section",
  validateSettingsSection,
  portfolioController.updateSettingsSection,
);

// CRUD Skills
router.get("/skills", portfolioController.listSkills);
router.post("/skills", validate(skillSchema), portfolioController.createSkill);
router.put("/skills/:id", validate(skillSchema), portfolioController.updateSkill);
router.delete("/skills/:id", portfolioController.deleteSkill);

// CRUD Projects
router.get("/projects", portfolioController.listProjects);
router.post("/projects", validate(projectSchema), portfolioController.createProject);
router.put(
  "/projects/:id",
  validate(projectSchema),
  portfolioController.updateProject,
);
router.delete("/projects/:id", portfolioController.deleteProject);

// CRUD Services
router.get("/services", portfolioController.listServices);
router.post("/services", validate(serviceSchema), portfolioController.createService);
router.put(
  "/services/:id",
  validate(serviceSchema),
  portfolioController.updateService,
);
router.delete("/services/:id", portfolioController.deleteService);

// CRUD Testimonials
router.get("/testimonials", portfolioController.listTestimonials);
router.post(
  "/testimonials",
  validate(testimonialSchema),
  portfolioController.createTestimonial,
);
router.put(
  "/testimonials/:id",
  validate(testimonialSchema),
  portfolioController.updateTestimonial,
);
router.delete("/testimonials/:id", portfolioController.deleteTestimonial);

// Messages: list + hapus (buat pesan tetap di route publik di atas)
router.get("/messages", portfolioController.listMessages);
router.delete("/messages/:id", portfolioController.deleteMessage);

export default router;
