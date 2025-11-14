import express from "express";
import User from "../models/User.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Create or update user with onboarding answers (requires authentication)
router.post("/onboard", authenticate, async (req, res) => {
  try {
    const { onboardingAnswers, personalizationProfile } = req.body;
    const userId = req.userId;

    // Update existing user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    user.onboardingAnswers = onboardingAnswers || user.onboardingAnswers;
    user.personalizationProfile = {
      ...user.personalizationProfile,
      ...personalizationProfile,
    };
    await user.save();

    res.json({
      success: true,
      userId: user._id,
      user: {
        name: user.name,
        personalizationProfile: user.personalizationProfile,
      },
    });
  } catch (error) {
    console.error("User onboarding error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get user profile (requires authentication)
router.get("/:userId", authenticate, async (req, res) => {
  try {
    // Verify user can only access their own profile
    if (req.params.userId !== req.userId) {
      return res.status(403).json({
        success: false,
        error: "Access denied",
      });
    }

    const user = await User.findById(req.params.userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        personalizationProfile: user.personalizationProfile,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;

