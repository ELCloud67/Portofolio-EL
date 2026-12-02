import ApiError from "../utils/apiError.js";
import * as portfolioModel from "../models/portfolio.model.js";

// Mengelompokkan skill flat dari DB menjadi skillGroups untuk UI publik.
// DB: [{ name, category, icon }, ...]
// UI: [{ name: "Frontend", items: [...] }, ...]
function groupSkills(skills) {
  const groups = new Map();

  for (const skill of skills) {
    const category = skill.category || "General";

    if (!groups.has(category)) {
      groups.set(category, []);
    }

    groups.get(category).push({
      id: skill.id,
      name: skill.name,
      icon: skill.icon,
    });
  }

  return Array.from(groups.entries()).map(([name, items]) => ({ name, items }));
}

// Bentuk data yang diterima halaman Portfolio.jsx / usePortfolioData.
export function getPublicPortfolio() {
  const settings = portfolioModel.getSettings();
  const skills = portfolioModel.listSkills();
  const projects = portfolioModel.listProjects();
  const services = portfolioModel.listServices();
  const testimonials = portfolioModel.listTestimonials();

  return {
    brand: settings.brand,
    navLinks: settings.navLinks,
    socials: settings.socials,
    hero: settings.hero,
    about: settings.about,
    skillGroups: groupSkills(skills),
    projects,
    services,
    testimonials,
    contact: settings.contact,
  };
}

// Angka ringkas untuk kartu di DashboardHome.
export function getDashboardSummary() {
  return {
    skills: portfolioModel.listSkills().length,
    projects: portfolioModel.listProjects().length,
    services: portfolioModel.listServices().length,
    testimonials: portfolioModel.listTestimonials().length,
    messages: portfolioModel.listMessages().length,
  };
}

export function getSettingsSection(section) {
  const settings = portfolioModel.getSettings();

  if (!(section in settings)) {
    throw new ApiError("Bagian settings tidak ditemukan", 404);
  }

  return settings[section];
}

export function updateSettingsSection(section, value) {
  const updated = portfolioModel.updateSettingsSection(section, value);

  if (updated == null) {
    throw new ApiError("Bagian settings tidak ditemukan", 404);
  }

  return updated;
}

export function listSkills() {
  return portfolioModel.listSkills();
}

export function createSkill(payload) {
  return portfolioModel.createSkill(payload);
}

export function updateSkill(id, payload) {
  const updated = portfolioModel.updateSkill(id, payload);

  if (!updated) {
    throw new ApiError("Skill tidak ditemukan", 404);
  }

  return updated;
}

export function deleteSkill(id) {
  if (!portfolioModel.deleteSkill(id)) {
    throw new ApiError("Skill tidak ditemukan", 404);
  }
}

export function listProjects() {
  return portfolioModel.listProjects();
}

export function createProject(payload) {
  return portfolioModel.createProject(payload);
}

export function updateProject(id, payload) {
  const updated = portfolioModel.updateProject(id, payload);

  if (!updated) {
    throw new ApiError("Project tidak ditemukan", 404);
  }

  return updated;
}

export function deleteProject(id) {
  if (!portfolioModel.deleteProject(id)) {
    throw new ApiError("Project tidak ditemukan", 404);
  }
}

export function listServices() {
  return portfolioModel.listServices();
}

export function createService(payload) {
  return portfolioModel.createService(payload);
}

export function updateService(id, payload) {
  const updated = portfolioModel.updateService(id, payload);

  if (!updated) {
    throw new ApiError("Service tidak ditemukan", 404);
  }

  return updated;
}

export function deleteService(id) {
  if (!portfolioModel.deleteService(id)) {
    throw new ApiError("Service tidak ditemukan", 404);
  }
}

export function listTestimonials() {
  return portfolioModel.listTestimonials();
}

export function createTestimonial(payload) {
  return portfolioModel.createTestimonial(payload);
}

export function updateTestimonial(id, payload) {
  const updated = portfolioModel.updateTestimonial(id, payload);

  if (!updated) {
    throw new ApiError("Testimonial tidak ditemukan", 404);
  }

  return updated;
}

export function deleteTestimonial(id) {
  if (!portfolioModel.deleteTestimonial(id)) {
    throw new ApiError("Testimonial tidak ditemukan", 404);
  }
}

export function listMessages() {
  return portfolioModel.listMessages();
}

export function createMessage(payload) {
  return portfolioModel.createMessage(payload);
}

export function deleteMessage(id) {
  if (!portfolioModel.deleteMessage(id)) {
    throw new ApiError("Pesan tidak ditemukan", 404);
  }
}
