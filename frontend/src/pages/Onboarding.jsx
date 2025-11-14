import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, ArrowRight, ArrowLeft } from "lucide-react";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState({});
  const navigate = useNavigate();
  const { user } = useAuth();

  // Pre-fill name and email from authenticated user
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const questions = [
    {
      id: "ageRange",
      q: "What's your age range?",
      opts: ["<18", "18–25", "26–35", "35+"],
    },
    {
      id: "workType",
      q: "What best describes your work?",
      opts: ["Student", "Professional", "Freelancer", "Other"],
    },
    {
      id: "dailyActivity",
      q: "How do you spend most of your day?",
      opts: ["Work", "Study", "Socializing", "Alone"],
    },
    {
      id: "communicationTone",
      q: "What's your communication tone preference?",
      opts: ["Empathetic", "Motivational", "Analytical", "Casual"],
    },
    {
      id: "mentalHealthGoal",
      q: "Your mental health goal?",
      opts: [
        "Reduce anxiety",
        "Find motivation",
        "Emotional balance",
        "Self-discovery",
      ],
    },
    {
      id: "stressLevel",
      q: "How often do you feel stressed?",
      opts: ["Rarely", "Sometimes", "Often", "Always"],
    },
    {
      id: "sleepQuality",
      q: "How would you rate your sleep quality?",
      opts: ["Excellent", "Good", "Fair", "Poor"],
    },
    {
      id: "socialSupport",
      q: "How would you describe your social support?",
      opts: ["Strong", "Moderate", "Limited", "None"],
    },
    {
      id: "therapyExperience",
      q: "Have you had therapy before?",
      opts: ["Yes, regularly", "Yes, occasionally", "No, but interested", "No"],
    },
    {
      id: "preferredHelp",
      q: "What do you need help with most?",
      opts: [
        "Managing emotions",
        "Making decisions",
        "Building confidence",
        "Coping with stress",
      ],
    },
    {
      id: "responseStyle",
      q: "How do you prefer responses?",
      opts: ["Short and direct", "Detailed explanations", "Question-based", "Storytelling"],
    },
    {
      id: "checkInFrequency",
      q: "How often would you like to check in?",
      opts: ["Daily", "Few times a week", "Weekly", "As needed"],
    },
  ];

  const handleAnswer = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user || !user.id) {
      alert("Please log in to continue");
      navigate("/login");
      return;
    }

    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions");
      return;
    }

    try {
      const personalizationProfile = {
        name,
        ageRange: answers.ageRange,
        workType: answers.workType,
        dailyActivity: answers.dailyActivity,
        communicationTone: answers.communicationTone,
        mentalHealthGoal: answers.mentalHealthGoal,
        stressLevel: answers.stressLevel,
        sleepQuality: answers.sleepQuality,
        socialSupport: answers.socialSupport,
        therapyExperience: answers.therapyExperience,
        preferredHelp: answers.preferredHelp,
        responseStyle: answers.responseStyle,
        checkInFrequency: answers.checkInFrequency,
      };

      const response = await api.post("/users/onboard", {
        onboardingAnswers: answers,
        personalizationProfile,
      });

      if (response.data.success) {
        // Update user profile in localStorage
        const updatedUser = {
          ...user,
          personalizationProfile: response.data.user.personalizationProfile,
        };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        localStorage.setItem("userProfile", JSON.stringify(response.data.user));
        navigate("/chat");
      }
    } catch (error) {
      console.error("Onboarding error:", error);
      alert("Failed to complete onboarding. Please try again.");
    }
  };

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-black text-white flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            <Brain className="w-16 h-16 mx-auto mb-4 text-blue-400" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-2">Welcome to MindMate</h1>
          <p className="text-gray-300">Let's personalize your AI therapist experience</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Step {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-[#151b3d] rounded-full h-2">
            <motion.div
              className="bg-blue-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Name and Email are pre-filled from user account, so we skip the input step */}

        {/* Questions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-[#151b3d] rounded-xl p-6 border border-[#1e2747] mb-6"
          >
            <h2 className="text-2xl font-semibold mb-6">{currentQuestion.q}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.opts.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(currentQuestion.id, opt)}
                  className={`px-4 py-3 rounded-lg transition-all ${
                    answers[currentQuestion.id] === opt
                      ? "bg-blue-600 text-white scale-105"
                      : "bg-[#0a0e27] text-gray-300 hover:bg-[#1e2747] border border-[#1e2747]"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
              currentStep === 0
                ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                : "bg-[#151b3d] text-white hover:bg-[#1e2747] border border-[#1e2747]"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-colors ${
              !answers[currentQuestion.id]
                ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <span>{currentStep === questions.length - 1 ? "Complete" : "Next"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

