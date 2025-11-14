import mongoose from "mongoose";

const blockSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    txHash: {
      type: String,
      required: true,
    },
    previousHash: {
      type: String,
    },
    data: {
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
blockSchema.index({ userId: 1, timestamp: -1 });
blockSchema.index({ txHash: 1 }, { unique: true });

export default mongoose.model("Block", blockSchema);

