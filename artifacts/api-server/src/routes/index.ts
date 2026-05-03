import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import portfolioRouter from "./portfolio";
import geminiRouter from "./gemini";
import adminRouter from "./admin";
import analyticsRouter from "./analytics";
import storageRouter from "./storage";
import certificatesRouter from "./certificates";
import mediaRouter from "./media";
import publicContentRouter from "./publicContent";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(portfolioRouter);
router.use(geminiRouter);
router.use(adminRouter);
router.use(analyticsRouter);
router.use(storageRouter);
router.use(certificatesRouter);
router.use(mediaRouter);
router.use(publicContentRouter);

export default router;
