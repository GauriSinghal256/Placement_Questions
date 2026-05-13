import { Router } from "express";
import companyRoutes from "./companyRoutes.js";
import experienceRoutes from "./experienceRoutes.js";

const router = Router();

router.use("/companies", companyRoutes);
router.use("/experiences", experienceRoutes);

export default router;
