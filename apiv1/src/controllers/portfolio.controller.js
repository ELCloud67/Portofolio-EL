import * as portfolioService from "../services/portfolio.services.js";

// Pola setiap handler:
// 1. panggil service
// 2. kirim JSON { success, data }
// 3. jika error → next(error) agar errorHandler yang menjawab

export function getPortfolio(_req, res, next) {
  try {
    const data = portfolioService.getPublicPortfolio();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function getSummary(_req, res, next) {
  try {
    const data = portfolioService.getDashboardSummary();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function getSettingsSection(req, res, next) {
  try {
    // Contoh: /settings/brand → req.params.section = "brand"
    const data = portfolioService.getSettingsSection(req.params.section);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function updateSettingsSection(req, res, next) {
  try {
    const data = portfolioService.updateSettingsSection(
      req.params.section,
      req.body,
    );
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function listSkills(_req, res, next) {
  try {
    res.status(200).json({ success: true, data: portfolioService.listSkills() });
  } catch (error) {
    next(error);
  }
}

export function createSkill(req, res, next) {
  try {
    const data = portfolioService.createSkill(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function updateSkill(req, res, next) {
  try {
    const data = portfolioService.updateSkill(Number(req.params.id), req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function deleteSkill(req, res, next) {
  try {
    portfolioService.deleteSkill(Number(req.params.id));
    res.status(200).json({ success: true, message: "Skill dihapus" });
  } catch (error) {
    next(error);
  }
}

export function listProjects(_req, res, next) {
  try {
    res
      .status(200)
      .json({ success: true, data: portfolioService.listProjects() });
  } catch (error) {
    next(error);
  }
}

export function createProject(req, res, next) {
  try {
    const data = portfolioService.createProject(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function updateProject(req, res, next) {
  try {
    const data = portfolioService.updateProject(Number(req.params.id), req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function deleteProject(req, res, next) {
  try {
    portfolioService.deleteProject(Number(req.params.id));
    res.status(200).json({ success: true, message: "Project dihapus" });
  } catch (error) {
    next(error);
  }
}

export function listServices(_req, res, next) {
  try {
    res
      .status(200)
      .json({ success: true, data: portfolioService.listServices() });
  } catch (error) {
    next(error);
  }
}

export function createService(req, res, next) {
  try {
    const data = portfolioService.createService(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function updateService(req, res, next) {
  try {
    const data = portfolioService.updateService(Number(req.params.id), req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function deleteService(req, res, next) {
  try {
    portfolioService.deleteService(Number(req.params.id));
    res.status(200).json({ success: true, message: "Service dihapus" });
  } catch (error) {
    next(error);
  }
}

export function listTestimonials(_req, res, next) {
  try {
    res
      .status(200)
      .json({ success: true, data: portfolioService.listTestimonials() });
  } catch (error) {
    next(error);
  }
}

export function createTestimonial(req, res, next) {
  try {
    const data = portfolioService.createTestimonial(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function updateTestimonial(req, res, next) {
  try {
    const data = portfolioService.updateTestimonial(
      Number(req.params.id),
      req.body,
    );
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function deleteTestimonial(req, res, next) {
  try {
    portfolioService.deleteTestimonial(Number(req.params.id));
    res.status(200).json({ success: true, message: "Testimonial dihapus" });
  } catch (error) {
    next(error);
  }
}

export function listMessages(_req, res, next) {
  try {
    res
      .status(200)
      .json({ success: true, data: portfolioService.listMessages() });
  } catch (error) {
    next(error);
  }
}

export function createMessage(req, res, next) {
  try {
    const data = portfolioService.createMessage(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export function deleteMessage(req, res, next) {
  try {
    portfolioService.deleteMessage(Number(req.params.id));
    res.status(200).json({ success: true, message: "Pesan dihapus" });
  } catch (error) {
    next(error);
  }
}
