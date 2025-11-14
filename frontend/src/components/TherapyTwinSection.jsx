import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, User, MessageCircle, Send, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function TherapyTwinSection() {
  const { user } = useAuth();
  const [twinPersona, setTwinPersona] = useState(null);
  const [conversation, setConversation] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTwin = async () => {
    setIsGenerating(true);
    setTimeout(() => {
      setTwinPersona({
        name: "MindMate Twin",
        tone: "empathetic and reflective",
        traits: ["calm", "thoughtful", "curious"],
        motto: "Understanding yourself is the first step to healing.",
      });
      setIsGenerating(false);
      setConversation([
        {
          sender: "MindMate Twin",
          text: "Hello! I'm your Therapy Twin, created from your emotional patterns. I'm here to help you reflect and understand yourself better. What's on your mind today?",
          timestamp: new Date(),
        },
      ]);
    }, 1500);
  };

  const getUserProfileData = () => {
    if (!user || !user.personalizationProfile) return null;
    
    const profile = user.personalizationProfile;
    return {
      name: profile.name || user.name || "there",
      ageRange: profile.ageRange || "",
      communicationTone: profile.communicationTone || "Empathetic",
      mentalHealthGoal: profile.mentalHealthGoal || "Emotional balance",
      workType: profile.workType || "",
      dailyActivity: profile.dailyActivity || "",
      stressLevel: profile.stressLevel || "",
      preferredTherapyStyle: profile.preferredTherapyStyle || "",
      sleepQuality: profile.sleepQuality || "",
      socialSupport: profile.socialSupport || "",
    };
  };

  const generateAboutUserResponse = () => {
    const profileData = getUserProfileData();
    if (!profileData) {
      return "I don't have much information about you yet. Could you tell me more about yourself?";
    }

    let response = `Based on what I know about you, ${profileData.name}:\n\n`;
    const details = [];

    if (profileData.ageRange) {
      details.push(`You're in the ${profileData.ageRange} age range.`);
    }

    if (profileData.communicationTone) {
      details.push(`You prefer ${profileData.communicationTone.toLowerCase()} communication.`);
    }

    if (profileData.mentalHealthGoal) {
      details.push(`Your primary mental health goal is: ${profileData.mentalHealthGoal}.`);
    }

    if (profileData.workType) {
      details.push(`You work as a ${profileData.workType}.`);
    }

    if (profileData.dailyActivity) {
      details.push(`Your daily activity level is: ${profileData.dailyActivity}.`);
    }

    if (profileData.stressLevel) {
      details.push(`Your current stress level is: ${profileData.stressLevel}.`);
    }

    if (profileData.preferredTherapyStyle) {
      details.push(`You prefer ${profileData.preferredTherapyStyle} therapy style.`);
    }

    if (profileData.sleepQuality) {
      details.push(`Your sleep quality is: ${profileData.sleepQuality}.`);
    }

    if (profileData.socialSupport) {
      details.push(`Your social support level is: ${profileData.socialSupport}.`);
    }

    if (details.length > 0) {
      response += details.join(" ") + "\n\n";
      response += "This is what I've learned about you from our conversations. Would you like to explore any of these aspects further?";
    } else {
      response = `I'm still getting to know you, ${profileData.name}. What would you like to share about yourself?`;
    }

    return response;
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || !twinPersona) return;

    const userMessage = input.trim().toLowerCase();
    const newMessage = {
      sender: "You",
      text: input.trim(),
      timestamp: new Date(),
    };
    setConversation((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      let responseText = "";
      
      if (
        userMessage.includes("tell me about myself") ||
        userMessage.includes("what do you know about me") ||
        userMessage.includes("who am i") ||
        userMessage.includes("about me") ||
        userMessage.includes("my profile") ||
        userMessage.includes("my information") ||
        userMessage.includes("what about me") ||
        userMessage.includes("describe me")
      ) {
        responseText = generateAboutUserResponse();
      } else if (userMessage.includes("my name") || userMessage.includes("what's my name")) {
        const profileData = getUserProfileData();
        responseText = profileData 
          ? `Your name is ${profileData.name}. It's nice to know you!`
          : "I don't have your name in my records. Could you tell me your name?";
      } else if (userMessage.includes("my age") || userMessage.includes("how old am i")) {
        const profileData = getUserProfileData();
        responseText = profileData && profileData.ageRange
          ? `You're in the ${profileData.ageRange} age range.`
          : "I don't have information about your age. Would you like to share that?";
      } else if (userMessage.includes("my goal") || userMessage.includes("what's my goal")) {
        const profileData = getUserProfileData();
        responseText = profileData && profileData.mentalHealthGoal
          ? `Your mental health goal is: ${profileData.mentalHealthGoal}. How are you working towards this goal?`
          : "I don't have information about your goals. What would you like to achieve?";
      } else if (userMessage.includes("my work") || userMessage.includes("what do i do")) {
        const profileData = getUserProfileData();
        responseText = profileData && profileData.workType
          ? `You work as a ${profileData.workType}. How does your work affect your mental well-being?`
          : "I don't have information about your work. Would you like to tell me about it?";
      } else if (userMessage.includes("my stress") || userMessage.includes("stress level")) {
        const profileData = getUserProfileData();
        responseText = profileData && profileData.stressLevel
          ? `Your current stress level is: ${profileData.stressLevel}. How are you managing this stress?`
          : "I don't have information about your stress level. How are you feeling today?";
      } else if (userMessage.includes("sad") || userMessage.includes("tired") || userMessage.includes("depressed")) {
        responseText = "You've mentioned feeling down. What do you think usually helps you in those moments? Sometimes understanding our patterns can help us navigate difficult times.";
      } else if (userMessage.includes("happy") || userMessage.includes("good") || userMessage.includes("great")) {
        responseText = "That's wonderful to hear! What made you feel that way? Understanding what brings us joy can help us cultivate more of those moments.";
      } else if (userMessage.includes("anxious") || userMessage.includes("worried") || userMessage.includes("stress")) {
        responseText = "Anxiety can be challenging. What do you think your past self would say about this situation? Sometimes reflection helps us see things from a different perspective.";
      } else if (userMessage.includes("thank") || userMessage.includes("thanks")) {
        responseText = "You're welcome! I'm here to help you reflect. What else would you like to explore about yourself today?";
      } else {
        responseText = "That sounds meaningful. What do you think your past self would say about this? Reflection can reveal insights we might not see in the moment.";
      }

      const response = {
        sender: twinPersona.name,
        text: responseText,
        timestamp: new Date(),
      };
      setConversation((prev) => [...prev, response]);
      setLoading(false);
    }, 1000);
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
          <Sparkles className="text-purple-400 w-6 h-6" /> Therapy Twin
        </h2>
        <p className="text-sm text-gray-400">
          Meet your reflective AI mirror — built from your emotions and chats.
        </p>
      </div>

      {!twinPersona ? (
        <div className="text-center my-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6"
          >
            <div className="w-24 h-24 mx-auto bg-purple-500/20 rounded-full flex items-center justify-center mb-4">
              <User className="w-12 h-12 text-purple-400" />
            </div>
            <p className="text-gray-300 mb-2 text-lg">
              Create Your Therapy Twin
            </p>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
              After understanding your patterns, we can create a "Mirror AI Twin" that speaks like you and helps you reflect on your thoughts and emotions.
            </p>
          </motion.div>
          <button
            onClick={generateTwin}
            disabled={isGenerating}
            className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 mx-auto ${
              isGenerating
                ? "bg-purple-700 text-purple-300 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl"
            }`}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating your Twin...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Create Therapy Twin</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#151b3d] border border-[#1e2747] p-5 rounded-xl mb-6"
          >
            <div className="text-center">
              <h3 className="text-xl font-semibold text-purple-300 mb-2">{twinPersona.name}</h3>
              <p className="text-sm mt-2 text-gray-300 italic mb-4">
                "{twinPersona.motto}"
              </p>
              <div className="flex justify-center gap-2 flex-wrap">
                {twinPersona.traits.map((trait, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-purple-600/30 text-purple-200 px-3 py-1.5 rounded-lg text-sm font-medium border border-purple-500/30"
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="bg-[#151b3d] border border-[#1e2747] rounded-xl p-4 h-[300px] overflow-y-auto mb-4 space-y-3 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-[#0d1b2a]">
            {conversation.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>Start a conversation with your Therapy Twin...</p>
              </div>
            ) : (
              conversation.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`flex ${
                    msg.sender === "You" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] p-3 rounded-xl ${
                      msg.sender === "You"
                        ? "bg-purple-600 text-white rounded-br-none"
                        : "bg-[#0d1b2a] border border-purple-500/30 text-gray-100 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <p className="text-xs mt-1.5 opacity-60">
                      {msg.sender === "You" ? "You" : twinPersona.name} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-[#0d1b2a] border border-purple-500/30 rounded-xl rounded-bl-none p-3">
                  <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
                </div>
              </motion.div>
            )}
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-grow bg-[#151b3d] border border-[#1e2747] text-white px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-500"
              placeholder="Ask or reflect with your Twin..."
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className={`px-4 py-3 rounded-lg transition-all ${
                !input.trim() || loading
                  ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl"
              }`}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 p-3 bg-purple-900/20 border border-purple-500/30 rounded-xl"
          >
            <p className="text-xs text-purple-200 text-center">
              💡 Your Therapy Twin reflects your communication style and helps you gain deeper self-awareness through conversation.
            </p>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

