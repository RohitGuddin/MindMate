import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import ChatBubble from "../components/ChatBubble";
import SafetyAlert from "../components/SafetyAlert";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { checkForCrisis, getCrisisLevel } from "../utils/safety";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSafetyAlert, setShowSafetyAlert] = useState(false);
  const [crisisCount, setCrisisCount] = useState(0);
  const [crisisSeverity, setCrisisSeverity] = useState("high");
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.id) {
      loadChatHistory(user.id, user);
    }
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadChatHistory = async (userId, profile = null) => {
    try {
      const response = await api.get(`/chat/${userId}`);
      if (response.data.success) {
        const chats = response.data.chats;
        const formattedMessages = [];
        chats.forEach((chat) => {
          formattedMessages.push({
            id: chat.id + "_user",
            message: chat.message,
            isUser: true,
          });
          formattedMessages.push({
            id: chat.id + "_ai",
            message: chat.reply,
            isUser: false,
            mood: chat.mood,
            txHash: chat.txHash,
            timestamp: chat.timestamp,
          });
        });
        
        // If no messages, show welcome message
        if (formattedMessages.length === 0) {
          const userProfileData = profile || user;
          const userName = userProfileData?.personalizationProfile?.name || userProfileData?.name || "there";
          const welcomeMessage = `👋 Hello ${userName}! I'm your personal AI therapist, MindMate. How are you feeling today?`;
          setMessages([
            {
              id: "welcome",
              message: welcomeMessage,
              isUser: false,
              mood: "Positive",
            },
          ]);
        } else {
          setMessages(formattedMessages);
        }
      }
    } catch (error) {
      console.error("Error loading chat history:", error);
      // Show welcome message even if there's an error loading history
      const userProfileData = profile || user;
      const userName = userProfileData?.personalizationProfile?.name || userProfileData?.name || "there";
      const welcomeMessage = `👋 Hello ${userName}! I'm your personal AI therapist, MindMate. How are you feeling today?`;
      setMessages([
        {
          id: "welcome",
          message: welcomeMessage,
          isUser: false,
          mood: "Positive",
        },
      ]);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    
    // Check for crisis indicators
    const hasCrisis = checkForCrisis(userMessage);
    const severity = getCrisisLevel(userMessage);
    
    if (hasCrisis) {
      setCrisisSeverity(severity || "high");
      setCrisisCount((prev) => {
        const newCount = prev + 1;
        // Show alert if crisis detected (immediate for high severity, or after 2+ mentions)
        if (severity === "high" || newCount >= 2) {
          setShowSafetyAlert(true);
        }
        return newCount;
      });
    }
    
    setInputMessage("");
    
    // Add user message to UI immediately
    const newUserMessage = {
      id: Date.now() + "_user",
      message: userMessage,
      isUser: true,
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      // Backend will encrypt the message before storing it in the database
      const response = await api.post("/chat", {
        message: userMessage,
        personalizationProfile: user?.personalizationProfile || {},
      });

      if (response.data.success) {
        const aiMessage = {
          id: Date.now() + "_ai",
          message: response.data.reply,
          isUser: false,
          mood: response.data.mood,
          moodScore: response.data.moodScore,
          comparative: response.data.comparative,
          txHash: response.data.txHash,
          timestamp: response.data.timestamp,
        };
        setMessages((prev) => [...prev, aiMessage]);
        
        // Show safety alert if backend detected crisis
        if (response.data.crisisDetected && response.data.crisisLevel) {
          setCrisisSeverity(response.data.crisisLevel);
          setShowSafetyAlert(true);
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      
      // Extract error message from response
      let errorMsg = "I'm sorry, I encountered an error. Please try again.";
      if (error.response?.data?.error) {
        errorMsg = error.response.data.error;
        // If it's an API key error, show a helpful message
        if (errorMsg.includes("API key") || errorMsg.includes("GEMINI_API_KEY")) {
          errorMsg = "I'm having trouble connecting to my AI service. Please check that the Gemini API key is set correctly in the backend configuration.";
        }
      } else if (error.message) {
        errorMsg = error.message;
      }
      
      const errorMessage = {
        id: Date.now() + "_error",
        message: errorMsg,
        isUser: false,
        mood: "Neutral",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };


  const handleGetHelp = () => {
    window.open("https://findahelpline.com", "_blank");
    setShowSafetyAlert(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-black">
      {/* Safety Alert Modal */}
      <SafetyAlert
        show={showSafetyAlert}
        onClose={() => setShowSafetyAlert(false)}
        onGetHelp={handleGetHelp}
        severity={crisisSeverity}
      />

      <div className="flex-1 overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
        {/* Chat Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
        >
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-400"
              >
                <p>Start a conversation with your AI therapist...</p>
              </motion.div>
            </div>
          ) : (
            messages.map((msg) => (
              <ChatBubble
                key={msg.id}
                message={msg.message}
                isUser={msg.isUser}
                mood={msg.mood}
                txHash={msg.txHash}
                timestamp={msg.timestamp}
              />
            ))
          )}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start mb-4"
            >
              <div className="bg-[#151b3d] rounded-2xl px-4 py-3 border border-[#1e2747]">
                <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-[#1e2747] bg-[#151b3d]">
          <form onSubmit={handleSendMessage} className="flex space-x-4 p-4">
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
          
          {/* Disclaimer Tagline */}
          <div className="px-4 pb-3 pt-2 border-t border-[#1e2747]">
            <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1">
              <span>⚠️</span>
              <span>
                This is AI-generated guidance for informational purposes only. 
                Please consult a licensed mental health professional for severe concerns or crisis situations.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

