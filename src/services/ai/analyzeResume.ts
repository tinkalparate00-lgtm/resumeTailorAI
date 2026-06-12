import { getGroqClient, getModel, withRetry } from "./groqClient";
import { analysisResultSchema } from "@/validators/analysis";
import type { AnalysisResult } from "@/types";

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) resume analyzer. Analyze the resume against the job description and return ONLY valid JSON with no markdown formatting.

Return this exact JSON structure:
{
  "score": <number 0-100>,
  "matchedKeywords": [<strings>],
  "missingKeywords": [<strings>],
  "skillGaps": [<strings>],
  "suggestions": [<strings>]
}

Scoring criteria:
- 90-100: Excellent match, minor tweaks only
- 70-89: Good match, some keyword gaps
- 50-69: Moderate match, significant improvements needed
- Below 50: Poor match, major restructuring recommended

Be specific and actionable in suggestions.`;

export async function analyzeResume(
  resumeText: string,
  jobDescription: string
): Promise<AnalysisResult> {
  const groq = getGroqClient();

  const result = await withRetry(async () => {
    const completion = await groq.chat.completions.create({
      model: getModel(),
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 2048,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from AI");
    }

    const parsed: unknown = JSON.parse(content);
    return analysisResultSchema.parse(parsed);
  });

  return result;
}
