import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, MessageCircle, TrendingUp, Heart, Sparkles, BarChart3, Wind, Activity, Users } from "lucide-react";
import MoodChart from "../components/MoodChart";
import BlockchainView from "../components/BlockchainView";
import MoodMeter from "../components/MoodMeter";
import MoodTrendChart from "../components/MoodTrendChart";
import DailyReflectionSummary from "../components/DailyReflectionSummary";
import WeeklyMentalReport from "../components/WeeklyMentalReport";
import GratitudeJournal from "../components/GratitudeJournal";
import BreathingExercise from "../components/BreathingExercise";
import ReflectionInsights from "../components/ReflectionInsights";
import BioSyncSection from "../components/BioSyncSection";
import TherapyTwinSection from "../components/TherapyTwinSection";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const [chats, setChats] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [stats, setStats] = useState({
    totalChats: 0,
    positiveMoods: 0,
    negativeMoods: 0,
    neutralMoods: 0,
  });
  const [currentMoodScore, setCurrentMoodScore] = useState(0);
  const [showReflection, setShowReflection] = useState(false);
  const [activeTab, setActiveTab] = useState("overview"); // "overview", "emotion", "gratitude", "weekly", or "breathing"
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.id) {
      loadDashboardData(user.id);
    }
  }, [user]);

  useEffect(() => {
    // Calculate average mood score from chats
    if (chats.length > 0) {
      const scores = chats
        .filter((chat) => chat.moodScore !== undefined)
        .map((chat) => chat.moodScore || 0);
      const avgScore = scores.length > 0 
        ? scores.reduce((a, b) => a + b, 0) / scores.length 
        : 0;
      setCurrentMoodScore(avgScore);
    }
  }, [chats]);

  const loadDashboardData = async (userId) => {
    try {
      // Load chats
      const chatResponse = await api.get(`/chat/${userId}`);
      if (chatResponse.data.success) {
        const chatData = chatResponse.data.chats;
        setChats(chatData);

        // Calculate stats
        const positive = chatData.filter((c) => c.mood === "Positive").length;
        const negative = chatData.filter((c) => c.mood === "Negative").length;
        const neutral = chatData.filter((c) => c.mood === "Neutral").length;

        setStats({
          totalChats: chatData.length,
          positiveMoods: positive,
          negativeMoods: negative,
          neutralMoods: neutral,
        });
      }

      // Load blockchain
      const blockResponse = await api.get(`/blockchain/${userId}`);
      if (blockResponse.data.success) {
        setBlocks(blockResponse.data.blocks.reverse());
      }
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
  };

  // Get chats with mood scores for emotion section
  const chatsWithMood = chats.filter((chat) => chat.moodScore !== undefined);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-black text-white p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Your MindMate Dashboard</h1>
          <p className="text-gray-400">
            Your mental health insights and blockchain transparency
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex space-x-4 mb-6 border-b border-[#1e2747]"
        >
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === "overview"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("emotion")}
            className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
              activeTab === "emotion"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Emotion</span>
          </button>
          <button
            onClick={() => setActiveTab("gratitude")}
            className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
              activeTab === "gratitude"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Gratitude</span>
          </button>
          <button
            onClick={() => setActiveTab("weekly")}
            className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
              activeTab === "weekly"
                ? "text-blue-400 border-b-2 border-blue-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Weekly Report</span>
          </button>
                 <button
                   onClick={() => setActiveTab("breathing")}
                   className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                     activeTab === "breathing"
                       ? "text-blue-400 border-b-2 border-blue-400"
                       : "text-gray-400 hover:text-white"
                   }`}
                 >
                   <Wind className="w-4 h-4" />
                   <span>Breathing</span>
                 </button>
                 <button
                   onClick={() => setActiveTab("biosync")}
                   className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                     activeTab === "biosync"
                       ? "text-blue-400 border-b-2 border-blue-400"
                       : "text-gray-400 hover:text-white"
                   }`}
                 >
                   <Activity className="w-4 h-4" />
                   <span>BioSync</span>
                 </button>
                 <button
                   onClick={() => setActiveTab("twin")}
                   className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                     activeTab === "twin"
                       ? "text-blue-400 border-b-2 border-blue-400"
                       : "text-gray-400 hover:text-white"
                   }`}
                 >
                   <Users className="w-4 h-4" />
                   <span>Therapy Twin</span>
                 </button>
               </motion.div>

        {/* User Profile Card */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747] mb-6"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">
                  {user.personalizationProfile?.name || user.name || "User"}
                </h2>
                <p className="text-gray-400">
                  {user.personalizationProfile?.communicationTone || "Empathetic"} •{" "}
                  {user.personalizationProfile?.mentalHealthGoal || "Emotional balance"}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center justify-between"
              >
                <div className="text-left">
                  <p className="text-sm text-gray-400">Total Chats</p>
                  <p className="text-2xl font-bold text-white">{stats.totalChats}</p>
                </div>
                <MessageCircle className="w-8 h-8 text-blue-400" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center justify-between"
              >
                <div className="text-left">
                  <p className="text-sm text-gray-400">Positive Moods</p>
                  <p className="text-2xl font-bold text-green-400">{stats.positiveMoods}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-400" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center justify-between"
              >
                <div className="text-left">
                  <p className="text-sm text-gray-400">Negative Moods</p>
                  <p className="text-2xl font-bold text-red-400">{stats.negativeMoods}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-red-400 rotate-180" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-[#151b3d] rounded-xl p-4 border border-[#1e2747] flex items-center justify-between"
              >
                <div className="text-left">
                  <p className="text-sm text-gray-400">Neutral Moods</p>
                  <p className="text-2xl font-bold text-yellow-400">{stats.neutralMoods}</p>
                </div>
                <MessageCircle className="w-8 h-8 text-yellow-400" />
              </motion.div>
            </div>


            {/* Mood Trend Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747] mb-6"
            >
              <h2 className="text-2xl font-semibold mb-4">Mood Trends</h2>
              <MoodChart chats={chats} />
            </motion.div>

            {/* Blockchain Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747]"
            >
              <h2 className="text-2xl font-semibold mb-4">Blockchain Ledger</h2>
              <BlockchainView blocks={blocks} />
            </motion.div>
          </>
        )}

        {/* Emotion Tab */}
        {activeTab === "emotion" && (
          <div className="space-y-6">
            {/* Mood Meter Display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747] flex items-center justify-center"
            >
              <div className="text-center">
                <h2 className="text-2xl font-semibold mb-4">Current Mood</h2>
                <MoodMeter moodScore={currentMoodScore} />
              </div>
            </motion.div>

            {/* Reflection Insights & Mood Trend Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReflectionInsights chats={chats} />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747]"
              >
                <h2 className="text-2xl font-semibold mb-4">Emotional Journey</h2>
                <MoodTrendChart messages={chatsWithMood} />
              </motion.div>
            </div>

            {/* Daily Reflection Button */}
            {chatsWithMood.length >= 10 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747] text-center"
              >
                <h2 className="text-2xl font-semibold mb-4">Daily Reflection</h2>
                <p className="text-gray-400 mb-4">
                  View your emotional summary and insights
                </p>
                <button
                  onClick={() => setShowReflection(true)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors"
                >
                  View Reflection Summary
                </button>
              </motion.div>
            )}
          </div>
        )}

        {/* Gratitude Tab */}
        {activeTab === "gratitude" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <GratitudeJournal />
          </motion.div>
        )}

        {/* Weekly Report Tab */}
        {activeTab === "weekly" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <WeeklyMentalReport chats={chats} />
          </motion.div>
        )}

        {/* Breathing Tab */}
        {activeTab === "breathing" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <BreathingExercise />
          </motion.div>
        )}

        {/* BioSync Tab */}
        {activeTab === "biosync" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <BioSyncSection />
          </motion.div>
        )}

        {/* Therapy Twin Tab */}
        {activeTab === "twin" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <TherapyTwinSection />
          </motion.div>
        )}

        {/* Daily Reflection Summary Modal */}
        {showReflection && (
          <DailyReflectionSummary
            messages={chatsWithMood}
            onClose={() => setShowReflection(false)}
          />
        )}
      </motion.div>
    </div>
  );
}
