import { Router } from "express";
import { createExperience, getExperiences } from "../controllers/experienceController.js";

const router = Router();

router.post("/", createExperience);
router.get("/", getExperiences);

export default router;
