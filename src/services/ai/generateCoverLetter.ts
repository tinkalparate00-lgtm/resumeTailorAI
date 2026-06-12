import { getGroqClient, getModel, withRetry } from "./groqClient";

const SYSTEM_PROMPT = `You are an expert career coach and professional writer. Write a compelling, tailored cover letter based on the resume and job description provided.

Requirements:
- 3-4 paragraphs
- Professional tone
- Highlight relevant skills and experience from the resume
- Address key requirements from the job description
- Include a strong opening and closing
- Do not use placeholder brackets like [Company Name] — use the actual company name from the job description
- Return only the cover letter text, no JSON or markdown formatting`;

export async function generateCoverLetter(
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
      temperature: 0.7,
      max_tokens: 2048,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from AI");
    }

    return content.trim();
  });
}
