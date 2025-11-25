# Mini AI Interview Screener (Backend Only) — Node.js + Express (Gemini-ready)

This repository contains a Node.js + Express backend for the "Mini AI Interview Screener" assignment,
configured to call **Google Gemini** or any other HTTP-based LLM by setting `GEMINI_API_URL` and `GEMINI_API_KEY`.

## What's included
- `POST /api/evaluate-answer` - evaluate single candidate answer (expects "Candidate says: <answer>")
- `POST /api/rank-candidates` - evaluate multiple candidates and return sorted results
- Generic LLM wrapper in `services/llm.js` (adapt the payload if your Gemini endpoint uses a different schema)

## Setup (local)
1. Clone repo
2. `npm install`
3. Copy `.env.example` to `.env` and fill in `GEMINI_API_URL` and `GEMINI_API_KEY`
4. `npm run dev`
5. Open `http://localhost:8000/api` (or use Postman/curl)

## Example curl
Evaluate:
```
curl -X POST http://localhost:8000/api/evaluate-answer \
  -H "Content-Type: application/json" \
  -d '{"text":"Candidate says: I would use REST, JWT for auth, and write tests."}'
```

Rank:
```
curl -X POST http://localhost:8000/api/rank-candidates \
  -H "Content-Type: application/json" \
  -d '{"candidates":["Candidate says: I use JWT","Candidate says: I use sessions"]}'
```

## Notes about Gemini integration
- Different Gemini / Google Gen AI endpoints may expect different JSON shapes; update `services/llm.js` payload accordingly.
- If you have the exact Google Generative API client or the `googleapis` library setup, you can replace the fetch call with the official client for better reliability.
- Keep `temperature=0` for deterministic scoring.

## Loom script & submission
Use the same short Loom script provided in the original README. Record 2-3 minutes showing folder structure, how to run, and a demo call.

## Troubleshooting
- If you get JSON parsing errors, print the raw LLM response and adapt `services/llm.js` extraction logic.
- For production, add caching, retries, and rate-limit handling.
