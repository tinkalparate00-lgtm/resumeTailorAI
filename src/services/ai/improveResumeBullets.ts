import { getGroqClient, getModel, withRetry } from "./groqClient";

const SYSTEM_PROMPT = `You are an expert resume writer specializing in ATS optimization. Improve the bullet points from the resume to better match the job description.

Requirements:
- Use strong action verbs (Led, Developed, Implemented, Optimized, etc.)
- Include quantifiable achievements where possible
- Incorporate relevant keywords from the job description naturally
- Focus on impact and results
- Return 5-8 improved bullet points
- Format as a numbered list
- Return only the bullet points, no additional commentary`;

export async function improveResumeBullets(
  resumeText: string,
  jobDescription: string
): Promise<string> {
  const groq = getGroqClient();

  return withRetry(async () => {
    const completion = await groq.chat.completions.create({
      model: getModel(),
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}`,
        },
      ],
      temperature: 0.6,
      max_tokens: 2048,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from AI");
    }

    return content.trim();
  });
}
