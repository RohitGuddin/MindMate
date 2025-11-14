import express from "express";
import { analyzeSentiment } from "../utils/sentiment.js";
import { authenticate } from "../middleware/auth.js";
import fetch from "node-fetch";

const router = express.Router();

/**
 * Generate tone-adaptive AI response based on mood score
 */
function generateToneReply(message, tone, name = "there") {
  const tonePresets = {
    empathetic: {
      opening: [
        "I'm really sorry you're feeling like this",
        "I can hear the pain in your words",
        "I understand this is really difficult for you",
        "I'm here with you through this",
      ],
      middle: [
        "Let's take it slow and work through this together",
        "Your feelings are completely valid",
        "It's okay to feel this way",
        "We can navigate this step by step",
      ],
      closing: [
        "You're not alone in this",
        "I'm here to support you",
        "Take your time, there's no rush",
        "We'll get through this together",
      ],
    },
    neutral: {
      opening: [
        "I understand",
        "I hear you",
        "That makes sense",
        "I see what you mean",
      ],
      middle: [
        "Let's talk through it",
        "Tell me more about that",
        "How does that make you feel?",
        "What would help you right now?",
      ],
      closing: [
        "I'm here to listen",
        "We can explore this further",
        "What's on your mind?",
        "How can I support you?",
      ],
    },
    motivational: {
      opening: [
        "That's awesome!",
        "You're doing great!",
        "I'm so happy to hear that!",
        "That's wonderful!",
      ],
      middle: [
        "You're making real progress",
        "Keep up the amazing work",
        "You should be proud of yourself",
        "This is fantastic",
      ],
      closing: [
        "You've got this!",
        "Keep moving forward",
        "You're on the right track",
        "Celebrate this moment",
      ],
    },
  };

  const preset = tonePresets[tone] || tonePresets.neutral;
  const opening = preset.opening[Math.floor(Math.random() * preset.opening.length)];
  const middle = preset.middle[Math.floor(Math.random() * preset.middle.length)];
  const closing = preset.closing[Math.floor(Math.random() * preset.closing.length)];

  return `${opening}, ${name}. ${middle}. ${closing}.`;
}

/**
 * POST /api/sentiment-chat
 * Sentiment-based chat with tone adaptation
 */
router.post("/", authenticate, async (req, res) => {
  try {
    const { userMessage, personalizationProfile } = req.body;
    const userId = req.userId;

    if (!userMessage) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Analyze sentiment
    const sentimentResult = analyzeSentiment(userMessage);
    const moodScore = sentimentResult.score || 0;

    // Determine tone based on mood score
    let tone = "neutral";
    if (moodScore < -1) {
      tone = "empathetic";
    } else if (moodScore > 1) {
      tone = "motivational";
    }

    const name = personalizationProfile?.name || "there";

    // Check if Gemini API key is available
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      // Use tone-adaptive fallback response
      const reply = generateToneReply(userMessage, tone, name);
      
      return res.json({
        success: true,
        reply,
        moodScore,
        tone,
        mood: sentimentResult.mood,
        comparative: sentimentResult.comparative || 0,
      });
    }

    // Build tone-adaptive system prompt
    const toneInstructions = {
      empathetic: `You are responding to someone who is feeling down, sad, or distressed. Use a soft, empathetic, and gentle tone. Be patient, understanding, and validating. Avoid being overly cheerful. Focus on acknowledging their pain and offering gentle support.`,
      neutral: `You are having a normal conversation. Use a balanced, understanding, and supportive tone. Be professional yet warm.`,
      motivational: `You are responding to someone who is feeling positive or upbeat. Use an energetic, encouraging, and motivating tone. Celebrate their progress and positivity. Be enthusiastic but genuine.`,
    };

    const systemPrompt = `You are MindMate, a compassionate AI therapist. ${toneInstructions[tone]}

User Profile:
- Name: ${name}
${personalizationProfile?.communicationTone ? `- Preferred Tone: ${personalizationProfile.communicationTone}` : ''}
${personalizationProfile?.mentalHealthGoal ? `- Goal: ${personalizationProfile.mentalHealthGoal}` : ''}

Current User Mood: ${sentimentResult.mood} (Score: ${moodScore.toFixed(2)})

Provide a thoughtful, ${tone} response (4-8 sentences) that:
1. Acknowledges their current emotional state
2. Offers appropriate support based on their mood
3. Asks a thoughtful follow-up question
4. Maintains the ${tone} tone throughout

User Message: ${userMessage}

Your Response:`;

    // Call Gemini API
    const modelsToTry = ["gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.0-flash"];
    let geminiResponse = null;
    let modelUsed = null;

    for (const model of modelsToTry) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: systemPrompt,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: tone === "empathetic" ? 0.7 : tone === "motivational" ? 0.9 : 0.8,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 2048,
              },
            }),
          }
        );

        if (response.ok) {
          geminiResponse = response;
          modelUsed = model;
          break;
        }
      } catch (error) {
        console.error(`Error with model ${model}:`, error.message);
      }
    }

    let reply;
    if (geminiResponse) {
      const geminiData = await geminiResponse.json();
      reply =
        geminiData.candidates?.[0]?.content?.parts?.[0]?.text ||
        generateToneReply(userMessage, tone, name);
    } else {
      // Fallback to tone-adaptive response
      reply = generateToneReply(userMessage, tone, name);
    }

    res.json({
      success: true,
      reply,
      moodScore,
      tone,
      mood: sentimentResult.mood,
      comparative: sentimentResult.comparative || 0,
    });
  } catch (error) {
    console.error("Sentiment chat error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to process chat message",
    });
  }
});

export default router;

