import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Smile, AlertCircle } from "lucide-react";

export default function WeeklyMentalReport({ chats = [] }) {
  // Calculate weekly mood data from chats
  const getWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date();
    const weeklyData = [];

    // Get last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayName = days[date.getDay() === 0 ? 6 : date.getDay() - 1]; // Adjust for Monday start

      // Filter chats for this day
      const dayChats = chats.filter((chat) => {
        const chatDate = new Date(chat.timestamp);
        return (
          chatDate.getDate() === date.getDate() &&
          chatDate.getMonth() === date.getMonth() &&
          chatDate.getFullYear() === date.getFullYear()
        );
      });

      // Calculate average mood for the day
      const moodScores = dayChats
        .filter((chat) => chat.moodScore !== undefined)
        .map((chat) => chat.moodScore || 0);
      const avgMood = moodScores.length > 0
        ? moodScores.reduce((a, b) => a + b, 0) / moodScores.length
        : 0;

      weeklyData.push({
        day: dayName,
        mood: parseFloat(avgMood.toFixed(2)),
      });
    }

    // If no data, use dummy data for demo
    if (weeklyData.every((d) => d.mood === 0) && chats.length === 0) {
      return [
        { day: 'Mon', mood: 0.5 },
        { day: 'Tue', mood: 0.2 },
        { day: 'Wed', mood: -0.3 },
        { day: 'Thu', mood: 0.1 },
        { day: 'Fri', mood: 0.6 },
        { day: 'Sat', mood: 0.8 },
        { day: 'Sun', mood: 0.9 },
      ];
    }

    return weeklyData;
  };

  const weeklyData = getWeeklyData();
  const currentWeekAvg = weeklyData.reduce((a, b) => a + b.mood, 0) / weeklyData.length;
  
  // For comparison, calculate last week's average (using first 3 days as "last week")
  const lastWeekAvg = weeklyData.slice(0, 3).reduce((a, b) => a + b.mood, 0) / 3;
  const improvement = currentWeekAvg > lastWeekAvg;
  
  // Calculate progress metrics
  const calculateProgress = () => {
    // Stress reduction (negative mood = stress, so improvement = less negative = stress down)
    const stressChange = lastWeekAvg < 0 && currentWeekAvg > lastWeekAvg
      ? Math.abs(((currentWeekAvg - lastWeekAvg) / Math.abs(lastWeekAvg || 1)) * 100)
      : 0;
    
    // Confidence increase (positive mood = confidence, so improvement = more positive = confidence up)
    const confidenceChange = currentWeekAvg > lastWeekAvg && currentWeekAvg > 0
      ? ((currentWeekAvg - lastWeekAvg) / Math.abs(lastWeekAvg || 1)) * 100
      : 0;
    
    // Mood stability (lower variance = more stable)
    const currentVariance = weeklyData.reduce((sum, day) => {
      return sum + Math.pow(day.mood - currentWeekAvg, 2);
    }, 0) / weeklyData.length;
    
    const lastVariance = weeklyData.slice(0, 3).reduce((sum, day) => {
      return sum + Math.pow(day.mood - lastWeekAvg, 2);
    }, 0) / 3;
    
    const stabilityChange = lastVariance > 0 && currentVariance < lastVariance
      ? ((lastVariance - currentVariance) / lastVariance) * 100
      : 0;
    
    return {
      stressReduction: Math.min(stressChange, 50), // Cap at 50%
      confidenceIncrease: Math.min(confidenceChange, 50), // Cap at 50%
      stabilityImprovement: Math.min(stabilityChange, 50), // Cap at 50%
    };
  };
  
  const progress = calculateProgress();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#151b3d] border border-[#1e2747] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{data.day}</p>
          <p className="text-blue-300 text-sm">Mood: {data.mood.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      className="p-6 rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#0f172a] text-white shadow-xl border border-[#1e2747]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h2 className="text-xl font-semibold mb-4">Weekly Mental Report</h2>
      
      {/* Weekly Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Stress Reduction Card */}
        {progress.stressReduction > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Stress</p>
              <p className="text-lg font-bold text-red-400">
                ↓ {progress.stressReduction.toFixed(0)}%
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Confidence Increase Card */}
        {progress.confidenceIncrease > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Confidence</p>
              <p className="text-lg font-bold text-green-400">
                ↑ {progress.confidenceIncrease.toFixed(0)}%
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Stability Improvement Card */}
        {progress.stabilityImprovement > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
              <Smile className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Stability</p>
              <p className="text-lg font-bold text-blue-400">
                ↑ {progress.stabilityImprovement.toFixed(0)}%
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Fallback message if no progress */}
        {progress.stressReduction === 0 && progress.confidenceIncrease === 0 && progress.stabilityImprovement === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center space-x-3"
          >
            <AlertCircle className="w-6 h-6 text-yellow-400" />
            <p className="text-sm text-gray-300">
              Keep engaging to see your progress metrics! 📊
            </p>
          </motion.div>
        )}
      </div>
      
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={weeklyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2747" />
          <XAxis
            dataKey="day"
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />
          <YAxis
            stroke="#9ca3af"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            domain={[-2, 2]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="mood"
            stroke="#60a5fa"
            strokeWidth={3}
            dot={{ fill: "#60a5fa", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm text-blue-100"
      >
        {improvement && currentWeekAvg > 0.2
          ? `You were calmer this week. Average stress level ↓ ${Math.abs(((currentWeekAvg - lastWeekAvg) / Math.abs(lastWeekAvg || 1)) * 100).toFixed(0)}%.`
          : currentWeekAvg < -0.2
          ? "This week felt heavier. Remember to rest and breathe 💙"
          : "Your emotional balance is steady. Keep taking care of yourself 🌿"}
      </motion.p>
    </motion.div>
  );
}

