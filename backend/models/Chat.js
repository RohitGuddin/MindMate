import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    reply: {
      type: String,
      required: true,
    },
    mood: {
      type: String,
      enum: ["Positive", "Negative", "Neutral"],
      default: "Neutral",
    },
    moodScore: {
      type: Number,
      default: 0,
    },
    comparative: {
      type: Number,
      default: 0,
    },
    txHash: {
      type: String,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
chatSchema.index({ userId: 1, timestamp: -1 });

export default mongoose.model("Chat", chatSchema);

