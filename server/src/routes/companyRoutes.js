import { Router } from "express";
import { getCompanies, getCompanyReport } from "../controllers/companyController.js";

const router = Router();

router.get("/", getCompanies);
router.get("/:id/report", getCompanyReport);

export default router;
