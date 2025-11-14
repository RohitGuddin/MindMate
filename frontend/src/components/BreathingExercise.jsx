import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function BreathingExercise() {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState("Ready?");
  const [sessionDuration, setSessionDuration] = useState(30); // Default 30 seconds
  const [timeLeft, setTimeLeft] = useState(30);
  const [cycleCount, setCycleCount] = useState(0);
  const intervalRef = useRef(null);
  const phaseRef = useRef(null);
  
  // Available session durations
  const durations = [30, 60, 90, 120]; // in seconds

  // Breathing phases: Inhale (4s), Hold (2s), Exhale (4s) = 10s cycle
  const phases = [
    { name: "Inhale…", duration: 4000 },
    { name: "Hold…", duration: 2000 },
    { name: "Exhale…", duration: 4000 },
  ];

  // Timer countdown
  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setPhase("Session complete 🌿");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, sessionDuration]);

  // Phase cycling
  useEffect(() => {
    if (!isRunning) return;

    let currentPhaseIndex = 0;
    setPhase(phases[currentPhaseIndex].name);
    setCycleCount(0);
    let timeoutId;

    const cyclePhase = () => {
      const currentPhase = phases[currentPhaseIndex];
      timeoutId = setTimeout(() => {
        currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
        setPhase(phases[currentPhaseIndex].name);

        // Track cycles (3 cycles = 30 seconds)
        if (currentPhaseIndex === 0) {
          setCycleCount((prev) => prev + 1);
        }

        // Continue cycling if session is still running
        if (isRunning) {
          cyclePhase();
        }
      }, currentPhase.duration);
    };

    cyclePhase();

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
    setTimeLeft(sessionDuration);
    setPhase("Inhale…");
    setCycleCount(0);
  };

  const handleStop = () => {
    setIsRunning(false);
    setPhase("Ready?");
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (phaseRef.current) {
      clearTimeout(phaseRef.current);
    }
  };

  const handleReset = () => {
    handleStop();
    setTimeLeft(sessionDuration);
    setCycleCount(0);
  };
  
  const formatTime = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  };

  // Determine animation scale based on phase
  const getAnimationScale = () => {
    if (phase === "Inhale…") {
      return [1, 1.6, 1.6]; // Expand
    } else if (phase === "Hold…") {
      return [1.6, 1.6, 1.6]; // Hold expanded
    } else if (phase === "Exhale…") {
      return [1.6, 1, 1]; // Contract
    }
    return [1, 1, 1];
  };

  // Determine animation duration based on phase
  const getAnimationDuration = () => {
    if (phase === "Inhale…") return 4;
    if (phase === "Hold…") return 2;
    if (phase === "Exhale…") return 4;
    return 4;
  };

  return (
    <motion.div
      className="p-6 rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white shadow-xl border border-[#1e2747]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        Calm Breathing Exercise
      </h2>

      {!isRunning && phase !== "Session complete 🌿" ? (
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-32 h-32 rounded-full bg-blue-500/30 flex items-center justify-center mb-4"
          >
            <Play className="w-12 h-12 text-blue-400" />
          </motion.div>
          
          {/* Session Duration Selection */}
          <div className="w-full mb-4">
            <label className="block text-sm text-blue-200 mb-2 text-center">
              Choose Session Duration
            </label>
            <div className="grid grid-cols-4 gap-2">
              {durations.map((duration) => (
                <button
                  key={duration}
                  onClick={() => {
                    setSessionDuration(duration);
                    setTimeLeft(duration);
                  }}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    sessionDuration === duration
                      ? "bg-blue-600 text-white font-semibold scale-105"
                      : "bg-[#151b3d] border border-[#1e2747] text-gray-300 hover:bg-[#1e2747] hover:text-white"
                  }`}
                >
                  {formatTime(duration)}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleStart}
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 shadow-lg"
          >
            <Play className="w-5 h-5" />
            <span>Start {formatTime(sessionDuration)} Session</span>
          </button>
          <p className="text-sm text-blue-200 text-center">
            Follow the breathing rhythm to calm your mind
          </p>
        </div>
      ) : isRunning ? (
        <div className="flex flex-col items-center space-y-6">
          {/* Animated breathing circle */}
          <motion.div
            animate={{
              scale: getAnimationScale(),
            }}
            transition={{
              duration: getAnimationDuration(),
              repeat: Infinity,
              ease: phase === "Inhale…" ? "easeOut" : phase === "Exhale…" ? "easeIn" : "linear",
            }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-2xl flex items-center justify-center relative"
          >
            {/* Subtle pulse effect */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-blue-300/30"
            />
          </motion.div>

          {/* Phase text */}
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-3xl font-bold text-blue-200 mb-2">{phase}</p>
            <p className="text-sm text-blue-300">{timeLeft}s remaining</p>
          </motion.div>

          {/* Stop button */}
          <button
            onClick={handleStop}
            className="bg-red-600/80 hover:bg-red-600 transition-colors text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Pause className="w-4 h-4" />
            <span>Stop</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-6xl mb-4"
          >
            🌿
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-semibold text-green-400 text-center"
          >
            {phase}
          </motion.p>
          <p className="text-sm text-blue-200 text-center">
            Great job! Take a moment to notice how you feel.
          </p>
          <button
            onClick={handleReset}
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-4 py-2 rounded-lg flex items-center space-x-2 mt-4"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Start New Session</span>
          </button>
        </div>
      )}
    </motion.div>
  );
}

