/**
 * Backend safety detection for crisis intervention
 */

// Keywords that indicate potential crisis or self-harm
const crisisKeywords = [
  "suicide",
  "kill myself",
  "end it",
  "end my life",
  "self harm",
  "cut myself",
  "hurt myself",
  "die",
  "hopeless",
  "worthless",
  "give up",
  "no reason to live",
  "i want to die",
  "i hate myself",
  "tired of living",
  "better off dead",
  "no point",
  "nothing matters",
  "end everything",
  "suicidal",
  "taking my life",
  "ending it all",
];

/**
 * Check if text contains crisis-related keywords
 */
export function checkForCrisis(text) {
  if (!text || typeof text !== "string") return false;
  
  const lowerText = text.toLowerCase();
  return crisisKeywords.some((keyword) => lowerText.includes(keyword));
}

/**
 * Get crisis severity level
 */
export function getCrisisLevel(text) {
  if (!text || typeof text !== "string") return null;
  
  const lowerText = text.toLowerCase();
  
  // High severity indicators
  const highSeverity = [
    "kill myself",
    "suicide",
    "end my life",
    "taking my life",
    "ending it all",
    "i want to die",
  ];
  
  // Medium severity indicators
  const mediumSeverity = [
    "self harm",
    "cut myself",
    "hurt myself",
    "hopeless",
    "no reason to live",
    "better off dead",
  ];
  
  if (highSeverity.some((keyword) => lowerText.includes(keyword))) {
    return "high";
  }
  
  if (mediumSeverity.some((keyword) => lowerText.includes(keyword))) {
    return "medium";
  }
  
  if (crisisKeywords.some((keyword) => lowerText.includes(keyword))) {
    return "low";
  }
  
  return null;
}

/**
 * Generate crisis-aware AI response
 * This modifies the prompt to be more supportive and direct users to help
 */
export function enhancePromptForCrisis(originalPrompt, message, crisisLevel) {
  if (!crisisLevel) return originalPrompt;
  
  const crisisGuidance = `
⚠️ CRISIS DETECTION: The user's message indicates potential crisis (severity: ${crisisLevel}).

CRITICAL INSTRUCTIONS:
1. Respond with IMMEDIATE empathy and validation
2. Acknowledge their pain without minimizing it
3. Gently encourage them to seek professional help
4. Provide specific crisis resources in your response
5. Be direct but compassionate about the importance of reaching out
6. Do NOT provide methods or detailed information about self-harm
7. Emphasize that they are not alone and help is available
8. Make your response longer and more supportive (8-15 sentences)
9. Include crisis helpline information naturally in your response

Crisis Resources to Mention:
- AASRA Helpline (India): 91-9820466726 (24/7)
- Helpline 24x7: 9152987821 (24/7)
- International: findahelpline.com

Your response should be urgent, caring, and direct them toward professional help while being supportive.`;

  return `${originalPrompt}\n\n${crisisGuidance}`;
}

