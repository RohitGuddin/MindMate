import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { Heart, Activity, Brain, TrendingUp } from "lucide-react";

export default function BioSyncSection() {
  const [data, setData] = useState([]);
  const [mindBodyScore, setMindBodyScore] = useState(0);
  const [healthMetrics, setHealthMetrics] = useState({
    avgHeartRate: 0,
    avgSleep: 0,
    avgStress: 0,
  });

  // Generate mock health data (unique per user session)
  useEffect(() => {
    // Generate 7 days of mock health data
    const mockHealthData = Array.from({ length: 7 }, (_, i) => {
      const day = new Date();
      day.setDate(day.getDate() - (6 - i));
      const dayName = day.toLocaleDateString("en-US", { weekday: "short" });
      
      return {
        day: dayName,
        heartRate: Math.round(60 + Math.random() * 25), // 60-85 bpm
        sleep: parseFloat((6 + Math.random() * 2.5).toFixed(1)), // 6-8.5 hours
        stressLevel: Math.round(20 + Math.random() * 60), // 20-80 stress
      };
    });

    setData(mockHealthData);

    // Calculate averages
    const avgHR = mockHealthData.reduce((a, b) => a + b.heartRate, 0) / mockHealthData.length;
    const avgSleep = mockHealthData.reduce((a, b) => a + b.sleep, 0) / mockHealthData.length;
    const avgStress = mockHealthData.reduce((a, b) => a + b.stressLevel, 0) / mockHealthData.length;

    setHealthMetrics({
      avgHeartRate: Math.round(avgHR),
      avgSleep: parseFloat(avgSleep.toFixed(1)),
      avgStress: Math.round(avgStress),
    });

    // Calculate Mind–Body Sync Score
    // Formula: Higher sleep, lower stress, optimal heart rate = better sync
    const sleepScore = Math.min(100, (avgSleep / 8) * 100); // 8 hours = 100%
    const stressScore = 100 - avgStress; // Lower stress = higher score
    const hrScore = avgHR >= 60 && avgHR <= 80 ? 100 : Math.max(0, 100 - Math.abs(avgHR - 70) * 2); // Optimal 60-80 bpm
    
    const score = (sleepScore * 0.4 + stressScore * 0.4 + hrScore * 0.2);
    setMindBodyScore(Math.max(0, Math.min(100, score)));
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#151b3d] border border-[#1e2747] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold mb-2">{payload[0].payload.day}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name === "Sleep Hours" ? `${entry.value} hrs` : entry.name === "Heart Rate" ? `${entry.value} bpm` : `${entry.value}%`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Excellent Sync";
    if (score >= 60) return "Good Sync";
    if (score >= 40) return "Moderate Sync";
    return "Needs Attention";
  };

  return (
    <motion.div
      className="p-6 rounded-2xl bg-gradient-to-br from-[#0d1b2a] to-[#1b263b] text-white shadow-xl border border-[#1e2747]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
          <Brain className="text-blue-400 w-6 h-6" /> BioSync – Mind–Body Tracker
        </h2>
        <p className="text-sm text-gray-400">
          Understand how your body and emotions sync through data-driven wellness insights.
        </p>
      </div>

      {/* Mind–Body Sync Score */}
      <div className="text-center my-6">
        <motion.div
          className={`text-6xl font-extrabold ${getScoreColor(mindBodyScore)}`}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {mindBodyScore.toFixed(0)}%
        </motion.div>
        <p className="text-gray-400 mt-2 text-lg font-semibold">{getScoreLabel(mindBodyScore)}</p>
        <p className="text-gray-500 text-sm mt-1">Mind–Body Sync Score</p>
      </div>

      {/* Summary Chips */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 bg-[#151b3d] border border-[#1e2747] px-4 py-3 rounded-xl"
        >
          <Heart className="text-red-400" size={20} />
          <div>
            <p className="text-xs text-gray-400">Heart Rate</p>
            <p className="text-white font-semibold">{healthMetrics.avgHeartRate} bpm</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 bg-[#151b3d] border border-[#1e2747] px-4 py-3 rounded-xl"
        >
          <Activity className="text-green-400" size={20} />
          <div>
            <p className="text-xs text-gray-400">Sleep</p>
            <p className="text-white font-semibold">{healthMetrics.avgSleep} hrs</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-2 bg-[#151b3d] border border-[#1e2747] px-4 py-3 rounded-xl"
        >
          <TrendingUp className="text-yellow-400" size={20} />
          <div>
            <p className="text-xs text-gray-400">Stress Level</p>
            <p className="text-white font-semibold">{healthMetrics.avgStress}%</p>
          </div>
        </motion.div>
      </div>

      {/* Line Chart Visualization */}
      <div className="bg-[#151b3d] border border-[#1e2747] p-4 rounded-xl">
        <h3 className="text-lg font-semibold mb-4 text-blue-300">7-Day Health Trends</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2747" />
            <XAxis
              dataKey="day"
              stroke="#8ecae6"
              tick={{ fill: "#8ecae6", fontSize: 12 }}
            />
            <YAxis
              stroke="#8ecae6"
              tick={{ fill: "#8ecae6", fontSize: 12 }}
              yAxisId="left"
            />
            <YAxis
              orientation="right"
              stroke="#8ecae6"
              tick={{ fill: "#8ecae6", fontSize: 12 }}
              yAxisId="right"
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: "10px" }}
              formatter={(value) => (
                <span className="text-gray-300 text-sm">{value}</span>
              )}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="heartRate"
              stroke="#ef4444"
              strokeWidth={2}
              name="Heart Rate (bpm)"
              dot={{ fill: "#ef4444", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="sleep"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Sleep Hours"
              dot={{ fill: "#3b82f6", r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="stressLevel"
              stroke="#facc15"
              strokeWidth={2}
              name="Stress Level (%)"
              dot={{ fill: "#facc15", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Insight Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl"
      >
        <p className="text-sm text-blue-200 text-center">
          {mindBodyScore >= 80
            ? "🌟 Your mind and body are in excellent sync! Keep up the great work."
            : mindBodyScore >= 60
            ? "💙 Your mind-body connection is good. Focus on consistent sleep and stress management."
            : "💡 Your mind-body sync needs attention. Consider improving sleep quality and reducing stress."}
        </p>
      </motion.div>
    </motion.div>
  );
}

