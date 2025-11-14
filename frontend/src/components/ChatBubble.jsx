import { motion } from "framer-motion";
import { User, Bot } from "lucide-react";

export default function ChatBubble({ message, isUser, mood, txHash, timestamp }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div
        className={`flex items-start space-x-3 max-w-3xl ${
          isUser ? "flex-row-reverse space-x-reverse" : ""
        }`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
            isUser
              ? "bg-blue-600"
              : "bg-indigo-600"
          }`}
        >
          {isUser ? (
            <User className="w-4 h-4 text-white" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>

        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-[#151b3d] text-gray-100 border border-[#1e2747]"
          }`}
        >
          <p className="text-sm whitespace-pre-wrap">{message}</p>
          
          {!isUser && (
            <div className="mt-2 pt-2 border-t border-[#1e2747]">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className={`px-2 py-1 rounded ${
                  mood === "Positive" ? "bg-green-900/30 text-green-400" :
                  mood === "Negative" ? "bg-red-900/30 text-red-400" :
                  "bg-gray-800 text-gray-400"
                }`}>
                  {mood}
                </span>
                {txHash && (
                  <span className="font-mono text-[10px] truncate max-w-[200px]" title={txHash}>
                    🔗 {txHash.slice(0, 8)}...
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

