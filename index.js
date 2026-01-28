import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

console.log("DEBUG: Loading .env from:", path.join(__dirname, ".env"));
console.log("DEBUG: MONGODB_URI:", process.env.MONGODB_URI ? "Found" : "NOT FOUND (undefined)");
console.log("DEBUG: PORT:", process.env.PORT);


// Routes
import authRoutes from "./routes/auth.js";
import interviewRoutes from "./routes/interviews.js";
import userAnswerRoutes from "./routes/userAnswers.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// DB Connection
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
    res.send("API is running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/user-answers", userAnswerRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
