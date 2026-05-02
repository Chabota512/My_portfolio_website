import { Router } from "express";
import { ai } from "@workspace/integrations-gemini-ai";
import { AnalyzeProjectBody } from "@workspace/api-zod";

const router = Router();

router.post("/portfolio/analyze", async (req, res) => {
  const parsed = AnalyzeProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
    return;
  }

  const { title, problem, solution, role, tools, decisions, results } = parsed.data;

  const prompt = `You are an expert engineering portfolio reviewer. Evaluate this engineering project description and return structured feedback as JSON.

Project: "${title}"
Problem: ${problem}
Solution: ${solution}
${role ? `Engineer's Role: ${role}` : ""}
${tools ? `Tools Used: ${tools}` : ""}
${decisions ? `Key Design Decisions: ${decisions}` : ""}
${results ? `Results/Outcomes: ${results}` : ""}

Respond with ONLY valid JSON (no markdown, no code blocks) in this exact structure:
{
  "overall": <integer 1-10>,
  "clarity": { "score": <integer 1-10>, "feedback": "<specific feedback>" },
  "depth": { "score": <integer 1-10>, "feedback": "<specific feedback>" },
  "evidence": { "score": <integer 1-10>, "feedback": "<specific feedback>" },
  "engineeringThinking": { "score": <integer 1-10>, "feedback": "<specific feedback>" },
  "suggestions": ["<actionable improvement>", ...],
  "strengths": ["<specific strength>", ...],
  "verdict": "<2-3 sentence overall assessment>"
}

Evaluate:
- clarity: Is the problem clearly defined and understandable?
- depth: Are design decisions explained with engineering reasoning?
- evidence: Are there concrete results, metrics, or outcomes?
- engineeringThinking: Are trade-offs, constraints, and decisions discussed?

Be specific, actionable, and honest. A weak project should get low scores with clear paths to improvement.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { maxOutputTokens: 8192 },
    });

    const text = response.text ?? "";
    const cleaned = text.trim().replace(/^```json\n?/, "").replace(/\n?```$/, "").trim();
    const analysis = JSON.parse(cleaned);

    res.json(analysis);
  } catch (err) {
    req.log.error({ err }, "Failed to analyze project");
    res.status(500).json({ error: "Failed to analyze project" });
  }
});

export default router;
