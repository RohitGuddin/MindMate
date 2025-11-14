import express from "express";
import { getUserBlockchain } from "../utils/blockchain.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

/**
 * Get blockchain ledger for a user (requires authentication)
 */
router.get("/:userId", authenticate, async (req, res) => {
  try {
    // Verify user can only access their own blockchain
    if (req.params.userId !== req.userId) {
      return res.status(403).json({
        success: false,
        error: "Access denied",
      });
    }

    const blocks = await getUserBlockchain(req.params.userId);

    res.json({
      success: true,
      blocks: blocks.map((block) => ({
        id: block._id,
        txHash: block.txHash,
        previousHash: block.previousHash,
        timestamp: block.timestamp,
        createdAt: block.createdAt,
      })),
      totalBlocks: blocks.length,
    });
  } catch (error) {
    console.error("Get blockchain error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;

