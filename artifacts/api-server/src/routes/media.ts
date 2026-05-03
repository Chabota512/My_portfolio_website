import { Router, type IRouter, type Request, type Response } from "express";
import { db, mediaItemsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/media", async (req: Request, res: Response) => {
  try {
    const { category, projectId } = req.query as { category?: string; projectId?: string };
    let query = db.select().from(mediaItemsTable);
    const conditions = [];
    if (category) conditions.push(eq(mediaItemsTable.category, category));
    if (projectId) conditions.push(eq(mediaItemsTable.projectId, projectId));
    const items = conditions.length
      ? await db.select().from(mediaItemsTable).where(and(...conditions)).orderBy(mediaItemsTable.sortOrder, mediaItemsTable.createdAt)
      : await db.select().from(mediaItemsTable).orderBy(mediaItemsTable.sortOrder, mediaItemsTable.createdAt);
    res.json({ items });
  } catch (err) {
    req.log.error({ err }, "Failed to list media");
    res.status(500).json({ error: "Failed to fetch media" });
  }
});

router.post("/admin/media", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) { res.status(401).json({ error: "Unauthorized" }); return; }
  const { title, caption, objectPath, fileType, category, projectId, sortOrder } = req.body as {
    title?: string; caption?: string; objectPath?: string; fileType?: string;
    category?: string; projectId?: string; sortOrder?: number;
  };
  if (!objectPath?.trim() || !category?.trim()) {
    res.status(400).json({ error: "objectPath and category are required" });
    return;
  }
  try {
    const [item] = await db.insert(mediaItemsTable).values({
      title: title?.trim() ?? null,
      caption: caption?.trim() ?? null,
      objectPath: objectPath.trim(),
      fileType: fileType ?? "image",
      category: category.trim(),
      projectId: projectId?.trim() ?? null,
      sortOrder: sortOrder ?? 0,
    }).returning();
    res.json({ item });
  } catch (err) {
    req.log.error({ err }, "Failed to save media item");
    res.status(500).json({ error: "Failed to save media" });
  }
});

router.delete("/admin/media/:id", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) { res.status(401).json({ error: "Unauthorized" }); return; }
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  try {
    await db.delete(mediaItemsTable).where(eq(mediaItemsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete media item");
    res.status(500).json({ error: "Failed to delete media" });
  }
});

export default router;
