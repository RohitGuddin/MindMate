import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chatRoutes.js";
import sentimentChatRoutes from "./routes/sentimentChatRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import blockchainRoutes from "./routes/blockchainRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/sentiment-chat", sentimentChatRoutes);
app.use("/api/users", userRoutes);
app.use("/api/blockchain", blockchainRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "MindMate API is running" });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/mindmate")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

