import {
  getPortofolioData,
  submitContactMessage,
} from "../services/portofolio.services.js";

// GET /api/portofolio — data lengkap untuk halaman publik.
export function getPortofolio(_req, res, next) {
  try {
    const data = getPortofolioData();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/portofolio/messages — pesan dari form kontak.
export function createContactMessage(req, res, next) {
  try {
    const message = submitContactMessage(req.body);

    res.status(201).json({
      success: true,
      message: "Pesan berhasil dikirim",
      data: message,
    });
  } catch (error) {
    next(error);
  }
}
