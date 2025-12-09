import express from "express";
import { createSuggestion } from "../controllers/suggestionController.js";

const router = express.Router();

router.post("/suggest", createSuggestion);

export default router;
