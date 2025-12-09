import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import suggestionRoutes from "./routes/suggestionRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.use("/", suggestionRoutes);

const PORT = process.env.PORT || 5000;
app.get("/test", (req, res) => {
  res.send("API Working!");
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
