import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, BarChart3 } from "lucide-react";
import MoodMeter from "../components/MoodMeter";
import MoodTrendChart from "../components/MoodTrendChart";
import DailyReflectionSummary from "../components/DailyReflectionSummary";
import TypingAnimation from "../components/TypingAnimation";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function EmotionalChatUI() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentMoodScore, setCurrentMoodScore] = useState(0);
  const [showChart, setShowChart] = useState(false);
  const [showReflection, setShowReflection] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Show reflection after every 10 messages
    if (messages.length > 0 && messages.length % 10 === 0) {
      setShowReflection(true);
    }
  }, [messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");

    // Add user message immediately
    const newUserMessage = {
      id: Date.now() + "_user",
      message: userMessage,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const response = await api.post("/sentiment-chat", {
        userMessage,
        personalizationProfile: user?.personalizationProfile || {},
      });

      if (response.data.success) {
        const aiMessage = {
          id: Date.now() + "_ai",
          message: response.data.reply,
          isUser: false,
          moodScore: response.data.moodScore,
          mood: response.data.mood,
          tone: response.data.tone,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
        setCurrentMoodScore(response.data.moodScore);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = {
        id: Date.now() + "_error",
        message: "I'm sorry, I encountered an error. Please try again.",
        isUser: false,
        moodScore: 0,
        mood: "Neutral",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Get messages with mood scores for chart
  const messagesWithMood = messages.filter((msg) => msg.moodScore !== undefined);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white relative overflow-hidden">
      {/* Mood Meter - Floating top-right */}
      {messages.length > 0 && <MoodMeter moodScore={currentMoodScore} />}

      {/* Chart Toggle Button */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => setShowChart(!showChart)}
        className="fixed top-20 left-4 z-40 bg-[#151b3d] border border-[#1e2747] rounded-lg p-3 hover:bg-[#1e2747] transition-colors shadow-lg"
      >
        <BarChart3 className="w-5 h-5 text-blue-400" />
      </motion.button>

      {/* Mood Trend Chart - Slide in from left */}
      <AnimatePresence>
        {showChart && (
          <motion.div
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed left-0 top-0 h-full w-96 bg-[#151b3d] border-r border-[#1e2747] z-30 p-6 overflow-y-auto"
          >
            <h3 className="text-xl font-bold mb-4 text-blue-400">Mood Trend Chart</h3>
            <MoodTrendChart messages={messagesWithMood} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Chat Container */}
      <div
        ref={chatContainerRef}
        className={`flex-1 overflow-y-auto px-4 py-6 transition-all duration-300 ${
          showChart ? "ml-96" : ""
        }`}
      >
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold mb-2">Welcome to Emotional Chat</h2>
              <p className="text-gray-400">
                Start chatting to see real-time mood analysis and adaptive AI responses
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.isUser
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                      : "bg-gray-800 text-gray-100 shadow-lg"
                  }`}
                >
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                    className="whitespace-pre-wrap"
                  >
                    {msg.message}
                  </motion.p>
                  {!msg.isUser && msg.tone && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.2 }}
                      className="text-xs text-gray-400 mt-2 capitalize"
                    >
                      Tone: {msg.tone}
                    </motion.p>
                  )}
                </motion.div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <TypingAnimation />
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-[#1e2747] bg-[#151b3d] p-4">
        <form onSubmit={handleSendMessage} className="flex space-x-4 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 bg-[#0a0e27] border border-[#1e2747] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className={`px-6 py-3 rounded-lg transition-colors ${
              !inputMessage.trim() || isLoading
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </form>
        <p className="text-xs text-gray-400 text-center mt-2 max-w-4xl mx-auto">
          ⚠️ This is AI-generated guidance for informational purposes only. Please consult a
          licensed mental health professional for severe concerns.
        </p>
      </div>

      {/* Daily Reflection Summary */}
      {showReflection && (
        <DailyReflectionSummary
          messages={messagesWithMood}
          onClose={() => setShowReflection(false)}
        />
      )}
    </div>
  );
}

