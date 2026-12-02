import { Router } from "express";
import { infoUser, login, logout, updateProfile } from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.js";
import { validate } from "../validators/validate.js";
import { loginSchema, updateProfileSchema } from "../validators/schemas.js";

const router = Router();

// POST /api/auth/login
router.post("/login", validate(loginSchema), login);

// POST /api/auth/logout
router.post("/logout", logout);

// GET /api/auth/info-user
router.get("/info-user", verifyToken, infoUser);

// PUT /api/auth/profile — edit nama, email & password (dashboard header)
router.put("/profile", verifyToken, validate(updateProfileSchema), updateProfile);

export default router;
