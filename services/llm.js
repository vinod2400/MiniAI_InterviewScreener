import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_INSTRUCTIONS = `
You are an interview evaluator. Return ONLY valid JSON:
{
  "score": 1-5,
  "summary": "one line summary",
  "improvement": "one clear improvement"
}
Score strictly:
5 = Excellent
4 = Good
3 = Average
2 = Weak
1 = Poor/Incorrect
`;

export async function evaluateWithLLM(candidateText) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
${SYSTEM_INSTRUCTIONS}

Candidate Answer:
${candidateText}

Return strict JSON only.
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text().trim();
    console.log("Raw Gemini response:", text); // Debug log

    // Extract JSON - try multiple patterns
    let match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      // Try extracting from markdown code blocks
      match = text.match(/```json\s*([\s\S]*?)\s*```/);
      if (match) {
        match[0] = match[1]; // Use the captured group
      }
    }

    if (!match) {
      throw new Error("Could not extract JSON from response: " + text);
    }

    const parsed = JSON.parse(match[0]);
    parsed.score = Math.max(1, Math.min(5, Number(parsed.score)));

    return parsed;
  } catch (err) {
    console.error("GEMINI ERROR:", err);
    throw new Error("Unexpected Gemini response format: " + err.message);
  }
}
