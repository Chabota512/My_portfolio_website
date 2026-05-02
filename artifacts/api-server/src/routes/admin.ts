import { Router, type IRouter, type Request, type Response } from "express";
import { db, portfolioContentTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { portfolioData } from "../lib/defaultPortfolioData";
import { ai } from "@workspace/integrations-gemini-ai";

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

router.post("/admin/analyze-portfolio", async (req: Request, res: Response) => {
  if (!requireAdmin(req, res)) return;

  const rows = await db.select().from(portfolioContentTable);
  const contentMap: Record<string, unknown> = { ...portfolioData };
  for (const row of rows) contentMap[row.section] = row.data;

  const prompt = `You are an expert engineering portfolio reviewer. Analyze this portfolio for Chabota Mwenda, a Year 4 Mechatronics Engineering student at The Copperbelt University, Zambia. He is targeting internships and graduate roles in mining, industrial automation, and heavy industry.

PORTFOLIO CONTENT:
${JSON.stringify(contentMap, null, 2)}

Evaluate the portfolio and return a JSON object with EXACTLY this structure (no markdown, no explanation — pure JSON only):

{
  "overallScore": <integer 1-10>,
  "overallSummary": "<2-3 honest sentences about the portfolio's overall strength and what impression it makes on a recruiter>",
  "topPriorities": [
    "<single most important improvement to make>",
    "<second priority>",
    "<third priority>"
  ],
  "hero": {
    "score": <1-10>,
    "strengths": ["<specific strength>"],
    "weaknesses": ["<specific weakness>"],
    "suggestions": ["<actionable suggestion>"]
  },
  "about": {
    "score": <1-10>,
    "strengths": ["<specific strength>"],
    "weaknesses": ["<specific weakness>"],
    "suggestions": ["<actionable suggestion>"]
  },
  "projects": [
    {
      "title": "<project title>",
      "scores": {
        "clarity": <1-10>,
        "depth": <1-10>,
        "evidence": <1-10>,
        "engineeringThinking": <1-10>
      },
      "overallScore": <1-10>,
      "strengths": ["<specific strength>"],
      "weaknesses": ["<specific weakness>"],
      "suggestions": ["<specific, actionable improvement>"]
    }
  ],
  "explorations": {
    "score": <1-10>,
    "strengths": ["<specific strength>"],
    "weaknesses": ["<specific weakness>"],
    "suggestions": ["<actionable suggestion>"]
  },
  "skills": {
    "score": <1-10>,
    "strengths": ["<specific strength>"],
    "weaknesses": ["<specific weakness>"],
    "suggestions": ["<actionable suggestion>"]
  }
}

Scoring guide:
- Clarity (projects): Is the problem statement specific and understandable?
- Depth (projects): Are design decisions and reasoning explained, not just what was built?
- Evidence (projects): Are there measurable results, metrics, or clear outcomes?
- Engineering Thinking (projects): Are trade-offs, constraints, and technical choices discussed?

Be honest and direct. A score of 8+ means it is genuinely impressive. Most student portfolios score 4-6. Do not inflate scores.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const raw = response.text ?? "";
    const jsonMatch =
      raw.match(/```(?:json)?\n?([\s\S]*?)\n?```/) ??
      raw.match(/(\{[\s\S]*\})/);
    const jsonText = jsonMatch ? jsonMatch[1] : raw.trim();

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      res.status(422).json({ error: "AI returned invalid JSON. Try again.", raw });
      return;
    }

    res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Portfolio analysis error");
    res.status(500).json({ error: "Analysis failed" });
  }
});

router.post("/admin/ai-content-edit", async (req: Request, res: Response) => {
  if (!requireAdmin(req, res)) return;

  const { section, currentData, instruction } = req.body as {
    section: string;
    currentData: unknown;
    instruction: string;
  };

  if (!section || !instruction) {
    res.status(400).json({ error: "section and instruction are required" });
    return;
  }

  const prompt = `You are a portfolio content editor for Chabota Mwenda, a Mechatronics Engineering student at CBU, Zambia.

The user wants to update the "${section}" section of their portfolio.

Current data:
${JSON.stringify(currentData, null, 2)}

User instruction: ${instruction}

Return ONLY the updated data as valid JSON — no markdown, no explanation, no code fences. Preserve the exact same data structure and field names. Only change what the user asked for.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const raw = response.text ?? "";
    const jsonMatch =
      raw.match(/```(?:json)?\n?([\s\S]*?)\n?```/) ??
      raw.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);

    const jsonText = jsonMatch ? jsonMatch[1] : raw.trim();

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      res.status(422).json({ error: "AI returned invalid JSON. Try rephrasing.", raw });
      return;
    }

    res.json({ data: parsed });
  } catch (err) {
    req.log.error({ err }, "AI content edit error");
    res.status(500).json({ error: "AI request failed" });
  }
});

export default router;
