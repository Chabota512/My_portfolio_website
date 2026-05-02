import { Router, type IRouter, type Request, type Response } from "express";
import { db, portfolioContentTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { portfolioData } from "../lib/defaultPortfolioData";

const router: IRouter = Router();

function requireAdmin(req: Request, res: Response): boolean {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return false;
  }
  return true;
}

router.get("/admin/content", async (req: Request, res: Response) => {
  if (!requireAdmin(req, res)) return;

  const rows = await db.select().from(portfolioContentTable);
  const contentMap: Record<string, unknown> = { ...portfolioData };

  for (const row of rows) {
    contentMap[row.section] = row.data;
  }

  res.json(contentMap);
});

router.put("/admin/content", async (req: Request, res: Response) => {
  if (!requireAdmin(req, res)) return;

  const { section, data } = req.body as { section: string; data: unknown };

  if (!section || data === undefined) {
    res.status(400).json({ error: "section and data are required" });
    return;
  }

  await db
    .insert(portfolioContentTable)
    .values({ section, data: data as Record<string, unknown> })
    .onConflictDoUpdate({
      target: portfolioContentTable.section,
      set: { data: data as Record<string, unknown>, updatedAt: new Date() },
    });

  const rows = await db.select().from(portfolioContentTable);
  const contentMap: Record<string, unknown> = { ...portfolioData };
  for (const row of rows) {
    contentMap[row.section] = row.data;
  }

  res.json(contentMap);
});

export default router;
