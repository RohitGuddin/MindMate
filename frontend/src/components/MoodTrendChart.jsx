import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

export default function MoodTrendChart({ messages = [] }) {
  // Process messages to create chart data
  const chartData = messages
    .filter((msg) => msg.moodScore !== undefined)
    .map((msg, index) => ({
      index: index + 1,
      score: msg.moodScore || 0,
      mood: msg.mood || "Neutral",
      timestamp: msg.timestamp || new Date().toISOString(),
    }));

  // If no data, show empty state
  if (chartData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-64 flex items-center justify-center text-gray-400"
      >
        <p>Start chatting to see your mood trends...</p>
      </motion.div>
    );
  }

  // Color based on score
  const getColor = (score) => {
    if (score < -1) return "#ef4444"; // red
    if (score > 1) return "#22c55e"; // green
    return "#6b7280"; // gray
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#151b3d] border border-[#1e2747] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">Message #{data.index}</p>
          <p className="text-gray-300 text-sm">Score: {data.score.toFixed(2)}</p>
          <p className="text-gray-400 text-xs">Mood: {data.mood}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2747" />
          <XAxis
            dataKey="index"
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            label={{ value: "Message #", position: "insideBottom", offset: -5, fill: "#9ca3af" }}
          />
          <YAxis
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            label={{ value: "Mood Score", angle: -90, position: "insideLeft", fill: "#9ca3af" }}
            domain={[-5, 5]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="score"
            stroke={getColor(chartData[chartData.length - 1]?.score || 0)}
            strokeWidth={2}
            dot={{ fill: getColor(chartData[chartData.length - 1]?.score || 0), r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

