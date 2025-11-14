import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useState, useEffect } from "react";

export default function DailyReflectionSummary({ messages = [], onClose }) {
  const [show, setShow] = useState(true);

  // Calculate summary statistics
  const calculateSummary = () => {
    if (messages.length === 0) {
      return {
        dominantEmotion: "balanced",
        description: "You haven't chatted yet today.",
        avgScore: 0,
        trend: "neutral",
      };
    }

    const scores = messages
      .filter((msg) => msg.moodScore !== undefined)
      .map((msg) => msg.moodScore || 0);

    const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length || 0;

    // Count moods
    const moodCounts = messages.reduce((acc, msg) => {
      const mood = msg.mood || "Neutral";
      acc[mood] = (acc[mood] || 0) + 1;
      return acc;
    }, {});

    // Find dominant mood
    const dominantMood = Object.keys(moodCounts).reduce((a, b) =>
      moodCounts[a] > moodCounts[b] ? a : b
    );

    // Determine trend
    let trend = "neutral";
    let trendIcon = Minus;
    if (avgScore > 1) {
      trend = "positive";
      trendIcon = TrendingUp;
    } else if (avgScore < -1) {
      trend = "negative";
      trendIcon = TrendingDown;
    }

    // Generate description
    let dominantEmotion = "balanced";
    let description = "";

    if (avgScore < -1) {
      dominantEmotion = "mostly anxious";
      description = "You've been experiencing some difficult emotions today. Remember, it's okay to feel this way, and support is available.";
    } else if (avgScore > 1) {
      dominantEmotion = "upbeat";
      description = "You've been in a positive mood today! Keep up the great energy and continue nurturing your well-being.";
    } else {
      dominantEmotion = "balanced";
      description = "You've maintained a balanced emotional state today. That's a sign of good emotional regulation.";
    }

    return {
      dominantEmotion,
      description,
      avgScore,
      trend,
      trendIcon,
      dominantMood,
      totalMessages: messages.length,
    };
  };

  const summary = calculateSummary();
  const TrendIcon = summary.trendIcon;

  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-br from-[#151b3d] to-[#1e2747] border-2 border-blue-500 rounded-2xl p-8 max-w-md w-full shadow-2xl"
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-6"
          >
            <h2 className="text-3xl font-bold text-white mb-2">Daily Reflection</h2>
            <p className="text-gray-400 text-sm">Your emotional journey today</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-center mb-6"
          >
            <div className="text-6xl mb-4">
              {summary.avgScore < -1 ? "😔" : summary.avgScore > 1 ? "🙂" : "😐"}
            </div>
            <h3 className="text-2xl font-semibold text-blue-400 capitalize mb-2">
              {summary.dominantEmotion}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">{summary.description}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#0a0e27] rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Average Mood Score</span>
              <span
                className={`font-bold ${
                  summary.avgScore < -1
                    ? "text-red-400"
                    : summary.avgScore > 1
                    ? "text-green-400"
                    : "text-gray-400"
                }`}
              >
                {summary.avgScore.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Dominant Mood</span>
              <span className="text-white font-semibold">{summary.dominantMood}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total Messages</span>
              <span className="text-white font-semibold">{summary.totalMessages}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Trend</span>
              <TrendIcon
                className={`w-5 h-5 ${
                  summary.trend === "positive"
                    ? "text-green-400"
                    : summary.trend === "negative"
                    ? "text-red-400"
                    : "text-gray-400"
                }`}
              />
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            onClick={handleClose}
            className="w-full mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors"
          >
            Continue Chatting
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

