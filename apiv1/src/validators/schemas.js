import { z } from "zod";

// Helper: URL boleh kosong. Kalau diisi, harus valid.
const optionalHref = z.string().trim().optional().default("#");

// =========================
// AUTH
// =========================
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Email tidak valid")
    .transform((value) => value.toLowerCase()),
  password: z.string().min(1, "Password wajib diisi"),
});

// =========================
// FORM KONTAK PUBLIK (lama)
// Body dari form: { name, email, message }
// =========================
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Min 2 karakter"),
  email: z
    .string()
    .trim()
    .email("Email tidak valid")
    .transform((value) => value.toLowerCase()),
  subject: z.string().trim().optional(),
  message: z.string().trim().min(10, "Min 10 karakter"),
});

// =========================
// PESAN (format DB / dashboard)
// Body: { sender_name, sender_email, subject?, message }
// =========================
export const messageSchema = z.object({
  sender_name: z.string().min(2, "Min 2 karakter"),
  sender_email: z.string().email("Email tidak valid"),
  subject: z.string().optional(),
  message: z.string().min(10, "Min 10 karakter"),
});

// =========================
// SETTINGS (satu objek JSON per section)
// =========================
export const brandSchema = z.object({
  name: z.string().trim().min(1, "Nama brand wajib diisi"),
  href: optionalHref,
});

export const navLinksSchema = z.array(
  z.object({
    label: z.string().trim().min(1),
    href: z.string().trim().min(1),
  }),
);

export const socialsSchema = z.array(
  z.object({
    type: z.string().trim().min(1),
    href: z.string().trim().min(1),
    label: z.string().trim().min(1),
  }),
);

export const heroSchema = z.object({
  name: z.string().trim().min(1),
  title: z.string().trim().min(1),
  value: z.string().trim().min(1),
  photo: z
    .object({
      src: z.string().optional().default(""),
      alt: z.string().optional().default(""),
      label: z.string().optional().default("Foto profil"),
    })
    .optional()
    .default({ src: "", alt: "", label: "Foto profil" }),
  primaryCta: z
    .object({
      label: z.string().trim().min(1),
      href: optionalHref,
    })
    .optional(),
  secondaryCta: z
    .object({
      label: z.string().trim().min(1),
      href: optionalHref,
    })
    .optional(),
});

export const aboutSchema = z.object({
  paragraphs: z.array(z.string().trim().min(1)).default([]),
  skills: z.array(z.string().trim().min(1)).default([]),
  personality: z.string().optional().default(""),
  cvHref: optionalHref,
});

// Settings contact di dashboard (beda dengan contactSchema form publik)
export const contactSettingsSchema = z.object({
  whatsapp: z.string().trim().min(1),
  whatsappLabel: z.string().trim().min(1),
  email: z.string().trim().email("Email tidak valid"),
  location: z.string().trim().min(1),
});

// =========================
// COLLECTION (baris di tabel)
// =========================
export const skillSchema = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().min(1).default("General"),
  icon: z.string().trim().optional(),
  icon_name: z.string().trim().optional(),
  order_index: z.coerce.number().int().optional().default(0),
});

export const projectSchema = z.object({
  title: z.string().trim().min(1),
  slug: z.string().trim().optional(),
  year: z.string().trim().optional().default(""),
  problem: z.string().trim().optional().default(""),
  solution: z.string().trim().optional().default(""),
  tech: z.array(z.string().trim().min(1)).optional().default([]),
  image: z
    .object({
      src: z.string().optional().default(""),
      label: z.string().optional().default(""),
    })
    .optional(),
  image_url: z.string().optional(),
  image_label: z.string().optional(),
  demoHref: z.string().trim().optional().default("#"),
  githubHref: z.string().trim().optional().default("#"),
  demo_url: z.string().optional(),
  repo_url: z.string().optional(),
  order_index: z.coerce.number().int().optional().default(0),
  is_featured: z.coerce.boolean().optional().default(false),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().optional().default(""),
  price: z.string().trim().optional().default(""),
  icon: z.string().trim().optional(),
  icon_name: z.string().trim().optional(),
  order_index: z.coerce.number().int().optional().default(0),
});

export const testimonialSchema = z
  .object({
    name: z.string().trim().min(1).optional(),
    client_name: z.string().trim().min(1).optional(),
    role: z.string().trim().optional(),
    client_role: z.string().trim().optional(),
    company: z.string().trim().optional().default(""),
    quote: z.string().trim().optional(),
    content: z.string().trim().optional(),
    photo: z
      .object({
        label: z.string().optional().default("Foto"),
      })
      .optional(),
    photo_label: z.string().optional(),
    order_index: z.coerce.number().int().optional().default(0),
  })
  .refine((value) => value.name || value.client_name, {
    message: "Nama klien wajib diisi",
    path: ["name"],
  })
  .refine((value) => value.quote || value.content, {
    message: "Kutipan wajib diisi",
    path: ["quote"],
  });


// Edit profil dari dashboard header.
// - name & email selalu boleh diubah
// - newPassword opsional; jika diisi, currentPassword wajib
export const updateProfileSchema = z
  .object({
    name: z.string().trim().min(1, "Nama wajib diisi"),
    email: z
      .string()
      .trim()
      .email("Email tidak valid")
      .transform((value) => value.toLowerCase()),
    currentPassword: z.string().optional().default(""),
    newPassword: z.string().optional().default(""),
  })
  .superRefine((value, ctx) => {
    if (value.newPassword) {
      if (value.newPassword.length < 6) {
        ctx.addIssue({
          code: "custom",
          path: ["newPassword"],
          message: "Password baru minimal 6 karakter",
        });
      }
      if (!value.currentPassword) {
        ctx.addIssue({
          code: "custom",
          path: ["currentPassword"],
          message: "Password saat ini wajib diisi",
        });
      }
    }
  });
