import { Router, type IRouter, type Request, type Response } from "express";
import { db, certificatesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/certificates", async (req: Request, res: Response) => {
  try {
    const certs = await db
      .select()
      .from(certificatesTable)
      .orderBy(certificatesTable.createdAt);
    res.json({ certificates: certs });
  } catch (err) {
    req.log.error({ err }, "Failed to list certificates");
    res.status(500).json({ error: "Failed to fetch certificates" });
  }
});

router.post("/admin/certificates", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const { title, issuer, issuedDate, objectPath, fileType } = req.body as {
    title?: string;
    issuer?: string;
    issuedDate?: string | null;
    objectPath?: string;
    fileType?: string;
  };
  if (!title?.trim() || !issuer?.trim() || !objectPath?.trim()) {
    res.status(400).json({ error: "title, issuer and objectPath are required" });
    return;
  }
  try {
    const [cert] = await db
      .insert(certificatesTable)
      .values({
        title: title.trim(),
        issuer: issuer.trim(),
        issuedDate: issuedDate ?? null,
        objectPath: objectPath.trim(),
        fileType: fileType ?? "image",
      })
      .returning();
    res.json({ certificate: cert });
  } catch (err) {
    req.log.error({ err }, "Failed to save certificate");
    res.status(500).json({ error: "Failed to save certificate" });
  }
});

router.delete("/admin/certificates/:id", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    await db.delete(certificatesTable).where(eq(certificatesTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to delete certificate");
    res.status(500).json({ error: "Failed to delete certificate" });
  }
});

export default router;
