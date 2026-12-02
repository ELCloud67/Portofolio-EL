import ApiError from "../utils/apiError.js";
import {
  createMessage,
  findNavLinks,
  findProfile,
  findProjects,
  findServices,
  findSkills,
  findSocials,
  findTestimonials,
} from "../models/portofolio.model.js";

// JSON di SQLite disimpan sebagai TEXT. Gagal parse → fallback aman.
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

function buildSkillGroups(skills) {
  const groups = new Map();

  // Urutan kategori mengikuti kemunculan pertama di hasil query.
  for (const skill of skills) {
    if (!groups.has(skill.category)) {
      groups.set(skill.category, {
        name: skill.category,
        items: [],
      });
    }

    groups.get(skill.category).items.push({
      name: skill.name,
      icon: skill.icon_name ?? undefined,
    });
  }

  return Array.from(groups.values());
}

function mapProject(project) {
  return {
    title: project.title,
    year: project.year ?? undefined,
    problem: project.problem ?? undefined,
    solution: project.solution ?? undefined,
    tech: parseJson(project.skills_list, []),
    image: {
      src: project.image_url || undefined,
      label: project.image_label || `Thumbnail: ${project.title}`,
    },
    demoHref: project.demo_url || undefined,
    githubHref: project.repo_url || undefined,
  };
}

function mapService(service) {
  return {
    title: service.title,
    description: service.description ?? undefined,
    price: service.price ?? undefined,
    icon: service.icon_name ?? undefined,
  };
}

function mapTestimonial(item) {
  const roleParts = [item.client_role, item.company].filter(Boolean);

  return {
    quote: item.content,
    name: item.client_name,
    role: roleParts.join(" · ") || undefined,
    photo: {
      src: item.photo_url || undefined,
      label: "Foto",
    },
  };
}

// Menggabungkan semua tabel menjadi bentuk yang dipakai frontend.
export function getPortofolioData() {
  const profile = findProfile();

  if (!profile) {
    throw new ApiError("Data portofolio belum tersedia", 404);
  }

  return {
    brand: {
      name: profile.brand_name,
      href: profile.brand_href || "#home",
    },
    navLinks: findNavLinks().map((link) => ({
      label: link.label,
      href: link.href,
    })),
    socials: findSocials().map((social) => ({
      type: social.type,
      href: social.href,
      label: social.label ?? undefined,
    })),
    hero: {
      name: profile.full_name,
      title: profile.title ?? undefined,
      value: profile.value_text ?? undefined,
      photo: {
        src: profile.hero_image_url || undefined,
        alt: profile.hero_image_alt || profile.full_name,
        label: "Foto profil",
      },
      primaryCta: profile.primary_cta_label
        ? {
            label: profile.primary_cta_label,
            href: profile.primary_cta_href || "#projects",
          }
        : undefined,
      secondaryCta: profile.secondary_cta_label
        ? {
            label: profile.secondary_cta_label,
            href: profile.secondary_cta_href || "#contact",
          }
        : undefined,
    },
    about: {
      paragraphs: parseJson(profile.about_paragraphs, []),
      skills: parseJson(profile.about_skills, []),
      personality: profile.personality ?? undefined,
      cvHref: profile.resume_url || undefined,
    },
    skillGroups: buildSkillGroups(findSkills()),
    projects: findProjects().map(mapProject),
    services: findServices().map(mapService),
    testimonials: findTestimonials().map(mapTestimonial),
    contact: {
      whatsapp: profile.whatsapp || undefined,
      whatsappLabel: profile.whatsapp_label || undefined,
      email: profile.email || undefined,
      location: profile.location || undefined,
    },
  };
}

// Form kontak frontend: { name, email, message, subject? }
export function submitContactMessage(input) {
  return createMessage({
    senderName: input.name,
    senderEmail: input.email,
    subject: input.subject,
    message: input.message,
  });
}
