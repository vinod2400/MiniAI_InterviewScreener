#!/bin/bash
echo "Evaluate example:"
curl -s -X POST "http://127.0.0.1:8000/api/evaluate-answer" -H "Content-Type: application/json" -d '{"text":"Candidate says: I would use REST and JWT for auth, plus tests."}' | jq

echo "\nRank example:"
curl -s -X POST "http://127.0.0.1:8000/api/rank-candidates" -H "Content-Type: application/json" -d '{"candidates":["Candidate says: I use JWT","Candidate says: I use sessions"]}' | jq
