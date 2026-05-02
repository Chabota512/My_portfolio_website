import { Router, type IRouter } from "express";
import healthRouter from "./health";
import portfolioRouter from "./portfolio";
import geminiRouter from "./gemini";

const router: IRouter = Router();

router.use(healthRouter);
router.use(portfolioRouter);
router.use(geminiRouter);

export default router;
