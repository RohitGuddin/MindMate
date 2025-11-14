import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Phone, Globe, X } from "lucide-react";
import { crisisHelplines } from "../utils/safety";

export default function SafetyAlert({ show, onClose, onGetHelp, severity = "high" }) {
  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#0b1220] border-2 border-red-500 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          </motion.div>

          <h2 className="text-3xl font-bold text-red-400 mb-3">
            You Are Not Alone
          </h2>
          <p className="text-gray-200 mb-6 text-lg">
            It seems like you're expressing deep distress. Please reach out for
            immediate support. There are people who care and want to help you.
          </p>

          <div className="bg-[#151b3d] rounded-xl p-4 mb-6 border border-[#1e2747]">
            <h3 className="text-white font-semibold mb-3 flex items-center justify-center">
              <Phone className="w-4 h-4 mr-2" />
              Crisis Helplines (24/7)
            </h3>
            <ul className="text-left space-y-2 text-sm">
              {crisisHelplines.india.map((helpline, idx) => (
                <li key={idx} className="text-blue-300">
                  <span className="font-semibold">{helpline.name}:</span>{" "}
                  <a
                    href={`tel:${helpline.number.replace(/\s/g, "")}`}
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    {helpline.number}
                  </a>
                </li>
              ))}
              <li className="text-blue-300 mt-3">
                <span className="font-semibold">International Support:</span>{" "}
                <a
                  href="https://findahelpline.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline flex items-center"
                >
                  <Globe className="w-3 h-3 mr-1" />
                  findahelpline.com
                </a>
              </li>
            </ul>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors text-white"
            >
              I'm Okay
            </button>
            <button
              onClick={onGetHelp}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white font-semibold"
            >
              Get Help Now
            </button>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Your safety and well-being are our top priority. Please reach out to
            a professional if you're in crisis.
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

