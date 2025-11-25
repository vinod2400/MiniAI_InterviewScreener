import express from "express";
import { evaluateAnswer, rankCandidates } from "../controllers/interviewController.js";

const router = express.Router();

router.post("/evaluate-answer", evaluateAnswer);
router.post("/rank-candidates", rankCandidates);

export default router;
