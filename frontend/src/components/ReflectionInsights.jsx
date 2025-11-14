import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const summarizeSession = (moodDistribution) => {
  if (!moodDistribution || moodDistribution.total === 0) {
    return "Start chatting to see your reflection insights! 💙";
  }
  
  const { positive, negative, neutral, total } = moodDistribution;
  const positivePercent = (positive / total) * 100;
  const negativePercent = (negative / total) * 100;
  
  if (positivePercent > 50)
    return "You've shown improvement today — proud of you! 🌈";
  else if (negativePercent > 40)
    return "You seemed low today. Take rest and try again tomorrow 💙";
  else 
    return "You were neutral today — steady progress 👣";
};

const getEmojiForSentiment = (sentiment) => {
  if (sentiment < -0.5) return "😔";
  if (sentiment < -0.2) return "😐";
  if (sentiment < 0.2) return "🙂";
  if (sentiment < 0.5) return "😊";
  return "😄";
};

export default function ReflectionInsights({ chats = [] }) {
  const [summary, setSummary] = useState("");
  const [pieData, setPieData] = useState([]);
  const [moodDistribution, setMoodDistribution] = useState({ positive: 0, negative: 0, neutral: 0, total: 0 });
  const [currentEmoji, setCurrentEmoji] = useState("😐");

  // Colors for pie chart segments
  const COLORS = {
    Positive: "#10b981", // Green
    Negative: "#ef4444", // Red
    Neutral: "#f59e0b", // Amber
  };

  useEffect(() => {
    // Process chats to create mood distribution
    if (chats && chats.length > 0) {
      const moodCounts = {
        Positive: 0,
        Negative: 0,
        Neutral: 0,
      };

      chats.forEach((chat) => {
        const mood = chat.mood || "Neutral";
        if (moodCounts[mood] !== undefined) {
          moodCounts[mood]++;
        }
      });

      const total = chats.length;
      const distribution = {
        positive: moodCounts.Positive,
        negative: moodCounts.Negative,
        neutral: moodCounts.Neutral,
        total,
      };

      setMoodDistribution(distribution);

      // Create pie chart data
      const chartData = [
        {
          name: "Positive",
          value: moodCounts.Positive,
          percentage: total > 0 ? ((moodCounts.Positive / total) * 100).toFixed(1) : 0,
        },
        {
          name: "Negative",
          value: moodCounts.Negative,
          percentage: total > 0 ? ((moodCounts.Negative / total) * 100).toFixed(1) : 0,
        },
        {
          name: "Neutral",
          value: moodCounts.Neutral,
          percentage: total > 0 ? ((moodCounts.Neutral / total) * 100).toFixed(1) : 0,
        },
      ].filter((item) => item.value > 0); // Only show segments with data

      setPieData(chartData);

      // Set current emoji based on most common mood
      if (total > 0) {
        const mostCommonMood = Object.entries(moodCounts).reduce((a, b) =>
          moodCounts[a[0]] > moodCounts[b[0]] ? a : b
        )[0];
        
        if (mostCommonMood === "Positive") setCurrentEmoji("😊");
        else if (mostCommonMood === "Negative") setCurrentEmoji("😔");
        else setCurrentEmoji("😐");
      }
    } else {
      // Use mock data if no chats available
      const mockData = [
        { name: "Positive", value: 2, percentage: 40 },
        { name: "Negative", value: 1, percentage: 20 },
        { name: "Neutral", value: 2, percentage: 40 },
      ];
      setPieData(mockData);
      setMoodDistribution({ positive: 2, negative: 1, neutral: 2, total: 5 });
      setCurrentEmoji("😊");
    }
  }, [chats]);

  useEffect(() => {
    setSummary(summarizeSession(moodDistribution));
  }, [moodDistribution]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload || payload[0];
      return (
        <div className="bg-[#151b3d] border border-[#1e2747] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{data.name} Mood</p>
          <p className="text-blue-300 text-sm">
            Count: {data.value} messages
          </p>
          <p className="text-gray-400 text-xs">
            {data.percentage}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-sm font-semibold"
      >
        {percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ""}
      </text>
    );
  };

  const emojis = [
    { emoji: "😔", label: "Low" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "🙂", label: "Calm" },
    { emoji: "😊", label: "Positive" },
    { emoji: "😄", label: "Happy" },
  ];

  return (
    <motion.div
      className="bg-gradient-to-br from-[#0d1b2a] to-[#1b263b] text-white shadow-2xl rounded-2xl p-6 border border-[#1e2747]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h2 className="text-xl font-semibold tracking-wide text-blue-300 mb-4">
        🌤 Reflection Insights
      </h2>

      <div className="flex flex-col items-center gap-4">
        {/* Animated Emoji Bar with Labels */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex justify-between items-center mb-2">
            {emojis.map((item, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center"
                animate={{
                  scale: item.emoji === currentEmoji ? 1.1 : 1,
                }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <motion.span
                  className={`text-2xl ${
                    item.emoji === currentEmoji ? "text-blue-400" : "text-gray-400"
                  }`}
                >
                  {item.emoji}
                </motion.span>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between items-center text-xs text-gray-400">
            {emojis.map((item, i) => (
              <span
                key={i}
                className={`text-center ${
                  item.emoji === currentEmoji ? "text-blue-300 font-semibold" : ""
                }`}
                style={{ width: "20%" }}
              >
                {item.label}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 3D Pie Chart */}
        {pieData.length > 0 ? (
          <div className="w-full h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  {/* 3D Shadow Effect */}
                  <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                    <feOffset dx="2" dy="2" result="offsetblur" />
                    <feComponentTransfer>
                      <feFuncA type="linear" slope="0.3" />
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  {/* Gradient definitions for 3D effect */}
                  <linearGradient id="gradientPositive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.8} />
                  </linearGradient>
                  <linearGradient id="gradientNegative" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f87171" stopOpacity={1} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0.8} />
                  </linearGradient>
                  <linearGradient id="gradientNeutral" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity={1} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={CustomLabel}
                  outerRadius={80}
                  innerRadius={40}
                  fill="#8884d8"
                  dataKey="value"
                  filter="url(#shadow)"
                  stroke="#0f172a"
                  strokeWidth={2}
                >
                  {pieData.map((entry, index) => {
                    const gradientId = `gradient${entry.name}`;
                    return (
                      <Cell
                        key={`cell-${index}`}
                        fill={`url(#${gradientId})`}
                        style={{
                          filter: "drop-shadow(0px 4px 6px rgba(0, 0, 0, 0.3))",
                        }}
                      />
                    );
                  })}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => (
                    <span className="text-gray-300 text-sm">{value}</span>
                  )}
                  iconType="circle"
                  wrapperStyle={{ paddingTop: "10px" }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* 3D Effect Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-xl" />
            </div>
          </div>
        ) : (
          <div className="w-full h-64 flex items-center justify-center text-gray-400">
            <p>No mood data available yet</p>
          </div>
        )}

        {/* Reflection Message */}
        <motion.p
          className="text-center text-lg mt-3 text-blue-200 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {summary}
        </motion.p>
      </div>
    </motion.div>
  );
}

