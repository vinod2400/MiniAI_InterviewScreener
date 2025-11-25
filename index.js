import express from "express";
import dotenv from "dotenv";
import interviewRoutes from "./routes/interviewRoutes.js";
dotenv.config();

const app = express();
app.use(express.json());
app.use("/api", interviewRoutes);

app.get("/", (req, res) => {
  res.send("Mini AI Interview Screener Backend is running");
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () =>
  console.log(`Server running → http://localhost:${PORT}`)
);
