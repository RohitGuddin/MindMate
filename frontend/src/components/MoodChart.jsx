import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function MoodChart({ chats }) {
  // Process chats for chart data
  const chartData = chats
    .map((chat, index) => {
      const date = new Date(chat.timestamp);
      return {
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        mood: chat.mood === "Positive" ? 1 : chat.mood === "Negative" ? -1 : 0,
        score: chat.moodScore || 0,
      };
    })
    .slice(-30); // Last 30 chats

  return (
    <div className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747]">
      <h3 className="text-xl font-semibold mb-4 text-white">Mood Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2747" />
          <XAxis dataKey="date" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" domain={[-1, 1]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#151b3d",
              border: "1px solid #1e2747",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="mood"
            stroke="#3b82f6"
            strokeWidth={2}
            name="Mood"
            dot={{ fill: "#3b82f6", r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#8b5cf6"
            strokeWidth={2}
            name="Sentiment Score"
            dot={{ fill: "#8b5cf6", r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

