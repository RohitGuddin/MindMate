/**
 * Safety detection utilities for crisis intervention
 */

// Keywords that indicate potential crisis or self-harm
export const crisisKeywords = [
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
 * Returns: 'low', 'medium', 'high', or null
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
 * Crisis helpline information
 */
export const crisisHelplines = {
  india: [
    { name: "AASRA Helpline", number: "91-9820466726", available: "24/7" },
    { name: "Helpline 24x7", number: "9152987821", available: "24/7" },
    { name: "Vandrevala Foundation", number: "1860-2662-345", available: "24/7" },
  ],
  international: [
    { name: "International Crisis Text Line", number: "Text HOME to 741741", available: "24/7" },
    { name: "International Suicide Prevention", website: "https://findahelpline.com", available: "24/7" },
  ],
};

