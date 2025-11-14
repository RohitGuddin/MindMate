import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: function() {
        return this.email; // Password required if email is provided (registered user)
      },
    },
    onboardingAnswers: {
      type: Map,
      of: String,
      default: {},
    },
    personalizationProfile: {
      ageRange: String,
      workType: String,
      dailyActivity: String,
      communicationTone: String,
      mentalHealthGoal: String,
      stressLevel: String,
      name: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

