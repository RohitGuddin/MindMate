import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function MoodMeter({ moodScore = 0 }) {
  const [currentMood, setCurrentMood] = useState("neutral");
  const [emoji, setEmoji] = useState("😐");
  const [color, setColor] = useState("#6b7280"); // gray

  useEffect(() => {
    if (moodScore < -1) {
      setCurrentMood("negative");
      setEmoji("😔");
      setColor("#ef4444"); // red
    } else if (moodScore > 1) {
      setCurrentMood("positive");
      setEmoji("🙂");
      setColor("#22c55e"); // green
    } else {
      setCurrentMood("neutral");
      setEmoji("😐");
      setColor("#6b7280"); // gray
    }
  }, [moodScore]);

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="fixed top-20 right-4 z-40 bg-[#151b3d] border-2 rounded-full p-4 shadow-2xl"
      style={{ borderColor: color }}
    >
      <motion.div
        key={currentMood}
        initial={{ scale: 0.8, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="text-4xl"
      >
        {emoji}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs text-center mt-2 font-semibold capitalize"
        style={{ color }}
      >
        {currentMood}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-xs text-gray-400 text-center mt-1"
      >
        {moodScore.toFixed(1)}
      </motion.div>
    </motion.div>
  );
}

