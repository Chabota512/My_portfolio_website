import { Router, type IRouter, type Request, type Response } from "express";
import { db, portfolioContentTable } from "@workspace/db";
import { portfolioData } from "../lib/defaultPortfolioData";

const router: IRouter = Router();

router.get("/content", async (req: Request, res: Response) => {
  try {
    const rows = await db.select().from(portfolioContentTable);
    const contentMap: Record<string, unknown> = { ...(portfolioData as Record<string, unknown>) };
    for (const row of rows) {
      contentMap[row.section] = row.data;
    }
    res.json(contentMap);
  } catch (err) {
    req.log.error({ err }, "Failed to load public content");
    res.json(portfolioData);
  }
});

export default router;
