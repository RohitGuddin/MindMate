import crypto from "crypto";
import Block from "../models/Block.js";

/**
 * Generates a SHA-256 hash for a message
 */
export function generateHash(data) {
  return crypto.createHash("sha256").update(data + Date.now()).digest("hex");
}

/**
 * Creates a new block in the blockchain
 */
export async function createBlock(userId, data, previousHash = null) {
  try {
    // Get the last block for this user to chain it
    if (!previousHash) {
      const lastBlock = await Block.findOne({ userId }).sort({ timestamp: -1 });
      previousHash = lastBlock ? lastBlock.txHash : "0".repeat(64); // Genesis block
    }

    const txHash = generateHash(data + previousHash + userId.toString());
    
    const block = new Block({
      userId,
      txHash,
      previousHash,
      data,
      timestamp: new Date(),
    });

    await block.save();
    return block;
  } catch (error) {
    console.error("Block creation error:", error);
    throw error;
  }
}

/**
 * Gets all blocks for a user (blockchain ledger)
 */
export async function getUserBlockchain(userId) {
  try {
    const blocks = await Block.find({ userId }).sort({ timestamp: 1 });
    return blocks;
  } catch (error) {
    console.error("Error fetching blockchain:", error);
    return [];
  }
}

