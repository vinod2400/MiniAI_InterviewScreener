import { evaluateWithLLM } from "../services/llm.js";

export const evaluateAnswer = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.includes("Candidate says:")) {
      return res.status(400).json({
        error: 'Input must be in format: "Candidate says: <their answer>"'
      });
    }
    const result = await evaluateWithLLM(text);
    return res.json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};

export const rankCandidates = async (req, res) => {
  try {
    const { candidates } = req.body;
    if (!Array.isArray(candidates) || !candidates.length) {
      return res.status(400).json({ error: "Provide array of candidate answers" });
    }

    const results = [];
    for (const c of candidates) {
      try {
        const evaluated = await evaluateWithLLM(c);
        results.push({ input: c, ...evaluated });
      } catch (e) {
        results.push({
          input: c,
          score: 1,
          summary: "Evaluation failed",
          improvement: e.message
        });
      }
    }

    results.sort((a, b) => b.score - a.score);

    return res.json(results);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
};
