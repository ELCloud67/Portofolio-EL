import { Router } from "express";
import authRoutes from "./auth.route.js";
import portfolioRoutes from "./portfolio.route.js";

// Semua route di bawah ini dipasang pada /api di app.js.
const router = Router();

router.use("/auth", authRoutes);

// Path utama yang dipakai frontend doc: /api/portfolio/...
router.use("/portfolio", portfolioRoutes);

// Alias lama agar /api/portofolio tetap jalan (materi sebelumnya).
router.use("/portofolio", portfolioRoutes);

export default router;
