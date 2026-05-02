import { Router, type IRouter, type Request, type Response } from "express";
import { db, analyticsEventsTable } from "@workspace/db";
import { eq, count, avg, desc, gte, sql } from "drizzle-orm";

const router: IRouter = Router();

/* ─── Public: receive a tracking event ──────────────────────────────────── */
router.post("/analytics/event", async (req: Request, res: Response) => {
  const { eventType, sessionId, section, element, duration, referrer, userAgent, deviceType } =
    req.body as {
      eventType: string;
      sessionId?: string;
      section?: string;
      element?: string;
      duration?: number;
      referrer?: string;
      userAgent?: string;
      deviceType?: string;
    };

  if (!eventType) {
    res.status(400).json({ error: "eventType is required" });
    return;
  }

  await db.insert(analyticsEventsTable).values({
    eventType,
    sessionId: sessionId ?? null,
    section: section ?? null,
    element: element ?? null,
    duration: duration ?? null,
    referrer: referrer ?? null,
    userAgent: userAgent ?? null,
    deviceType: deviceType ?? null,
  });

  res.status(204).send();
});

/* ─── Admin: aggregated analytics report ─────────────────────────────────── */
router.get("/admin/analytics", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const [totalVisitorsRow] = await db
    .select({ count: sql<number>`COUNT(DISTINCT ${analyticsEventsTable.sessionId})` })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "page_view"));

  const [totalPageViewsRow] = await db
    .select({ count: count() })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "page_view"));

  const [avgTimeRow] = await db
    .select({ avg: avg(analyticsEventsTable.duration) })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "time_on_page"));

  const sectionViews = await db
    .select({
      section: analyticsEventsTable.section,
      count: count(),
    })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "section_view"))
    .groupBy(analyticsEventsTable.section)
    .orderBy(desc(count()));

  const linkClicks = await db
    .select({
      element: analyticsEventsTable.element,
      count: count(),
    })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "link_click"))
    .groupBy(analyticsEventsTable.element)
    .orderBy(desc(count()));

  const deviceRows = await db
    .select({
      deviceType: analyticsEventsTable.deviceType,
      count: count(),
    })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "page_view"))
    .groupBy(analyticsEventsTable.deviceType)
    .orderBy(desc(count()));

  const referrerRows = await db
    .select({
      referrer: analyticsEventsTable.referrer,
      count: count(),
    })
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "page_view"))
    .groupBy(analyticsEventsTable.referrer)
    .orderBy(desc(count()))
    .limit(10);

  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  const visitorsByDay = await db
    .select({
      date: sql<string>`DATE(${analyticsEventsTable.createdAt})`,
      visitors: sql<number>`COUNT(DISTINCT ${analyticsEventsTable.sessionId})`,
    })
    .from(analyticsEventsTable)
    .where(
      sql`${analyticsEventsTable.eventType} = 'page_view' AND ${analyticsEventsTable.createdAt} >= ${fourteenDaysAgo}`,
    )
    .groupBy(sql`DATE(${analyticsEventsTable.createdAt})`)
    .orderBy(sql`DATE(${analyticsEventsTable.createdAt})`);

  const recentVisits = await db
    .select()
    .from(analyticsEventsTable)
    .where(eq(analyticsEventsTable.eventType, "page_view"))
    .orderBy(desc(analyticsEventsTable.createdAt))
    .limit(20);

  res.json({
    totalVisitors: Number(totalVisitorsRow?.count ?? 0),
    totalPageViews: Number(totalPageViewsRow?.count ?? 0),
    avgTimeOnPage: Math.round(Number(avgTimeRow?.avg ?? 0)),
    sectionViews,
    linkClicks,
    deviceBreakdown: deviceRows,
    topReferrers: referrerRows,
    visitorsByDay,
    recentVisits,
  });
});

export default router;
