import Suggestion from "../models/Suggestion.js";

// POST /suggest  → Save a new suggestion
export const createSuggestion = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Suggestion text is required" });
    }

    const suggestion = new Suggestion({ text });
    await suggestion.save();

    res.status(201).json({ message: "Suggestion saved!", suggestion });
  } catch (err) {
    console.error("Error saving suggestion:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /suggest → Return all suggestions
export const getSuggestions = async (req, res) => {
  try {
    const suggestions = await Suggestion.find().sort({ createdAt: -1 });
    res.json(suggestions);
  } catch (err) {
    console.error("Error getting suggestions:", err);
    res.status(500).json({ message: "Server error" });
  }
};
