import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Save } from "lucide-react";

export default function GratitudeJournal() {
  const [entries, setEntries] = useState(["", "", ""]);
  const [savedEntries, setSavedEntries] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("gratitudeEntries")) || [];
    if (data.length > 0) {
      setSavedEntries(data);
    }
  }, []);

  const handleSave = () => {
    const newEntries = entries.filter((e) => e.trim() !== "");
    if (newEntries.length > 0) {
      const timestamp = new Date().toISOString();
      const entryData = {
        entries: newEntries,
        date: new Date().toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        timestamp,
      };

      // Get existing entries from localStorage
      const existing = JSON.parse(localStorage.getItem("gratitudeEntries")) || [];
      const updated = [entryData, ...existing].slice(0, 10); // Keep last 10 entries
      localStorage.setItem("gratitudeEntries", JSON.stringify(updated));
      
      setSavedEntries(updated);
      setEntries(["", "", ""]);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <motion.div
      className="p-6 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white shadow-xl border border-[#1e2747]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center space-x-2 mb-3">
        <Heart className="w-5 h-5 text-pink-400" />
        <h2 className="text-xl font-semibold">Gratitude Journal</h2>
      </div>
      <p className="text-sm mb-4 text-blue-100">
        Write 3 things you're grateful for today 🌿
      </p>

      <div className="space-y-3 mb-4">
        {entries.map((val, idx) => (
          <motion.input
            key={idx}
            type="text"
            value={val}
            onChange={(e) => {
              const newArr = [...entries];
              newArr[idx] = e.target.value;
              setEntries(newArr);
            }}
            placeholder={`Gratitude #${idx + 1}`}
            className="w-full p-3 rounded-lg bg-[#151b3d] border border-[#1e2747] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          />
        ))}
      </div>

      <motion.button
        onClick={handleSave}
        disabled={entries.every((e) => e.trim() === "")}
        className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all ${
          entries.every((e) => e.trim() === "")
            ? "bg-gray-700 text-gray-500 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
        }`}
        whileHover={entries.some((e) => e.trim() !== "") ? { scale: 1.02 } : {}}
        whileTap={entries.some((e) => e.trim() !== "") ? { scale: 0.98 } : {}}
      >
        <Save className="w-4 h-4" />
        <span>Save Gratitude</span>
      </motion.button>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-3 p-3 bg-green-600/20 border border-green-500/50 rounded-lg text-green-300 text-sm text-center"
          >
            ✨ Gratitude saved successfully!
          </motion.div>
        )}
      </AnimatePresence>

      {savedEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 pt-6 border-t border-[#1e2747]"
        >
          <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
            <Heart className="w-4 h-4 text-pink-400" />
            <span>Recent Entries</span>
          </h3>
          <div className="space-y-4 max-h-64 overflow-y-auto">
            <AnimatePresence>
              {savedEntries.slice(0, 5).map((entry, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#151b3d] rounded-lg p-4 border border-[#1e2747]"
                >
                  <p className="text-xs text-gray-400 mb-2">{entry.date}</p>
                  <ul className="list-disc list-inside space-y-1 text-blue-100 text-sm">
                    {entry.entries.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

