import mongoose from "mongoose";

const suggestionSchema = new mongoose.Schema({
  text: String,
});

export default mongoose.model("Suggestion", suggestionSchema);
