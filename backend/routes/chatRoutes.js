import express from "express";
import Chat from "../models/Chat.js";
import { encrypt, decrypt } from "../utils/encrypt.js";
import { analyzeSentiment } from "../utils/sentiment.js";
import { createBlock } from "../utils/blockchain.js";
import { authenticate, optionalAuthenticate } from "../middleware/auth.js";
import { checkForCrisis, getCrisisLevel, enhancePromptForCrisis } from "../utils/safety.js";
import fetch from "node-fetch";

const router = express.Router();

/**
 * Get chat history for a user (requires authentication)
 */
router.get("/:userId", authenticate, async (req, res) => {
  try {
    // Verify user can only access their own chats
    if (req.params.userId !== req.userId) {
      return res.status(403).json({
        success: false,
        error: "Access denied",
      });
    }

    const chats = await Chat.find({ userId: req.params.userId })
      .sort({ timestamp: 1 })
      .limit(100);

          res.json({
            success: true,
            chats: chats.map((chat) => ({
              id: chat._id,
              message: decrypt(chat.message),
              reply: chat.reply,
              mood: chat.mood,
              moodScore: chat.moodScore,
              comparative: chat.comparative,
              txHash: chat.txHash,
              timestamp: chat.timestamp,
            })),
          });
  } catch (error) {
    console.error("Get chat history error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * Send a message and get AI therapist response (requires authentication)
 */
router.post("/", authenticate, async (req, res) => {
  try {
    const { message, personalizationProfile } = req.body;
    const userId = req.userId; // Get from authenticated token

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Encrypt user message
    const encryptedMessage = encrypt(message);

    // Check for crisis indicators
    const hasCrisis = checkForCrisis(message);
    const crisisLevel = getCrisisLevel(message);
    
    if (hasCrisis) {
      console.warn(`⚠️ Crisis detected in user message (severity: ${crisisLevel})`);
    }

    // Analyze sentiment
    const sentimentResult = analyzeSentiment(message);

    // Build personalized prompt for Gemini
    const tone = personalizationProfile?.communicationTone || "Empathetic";
    const goal = personalizationProfile?.mentalHealthGoal || "Emotional balance";
    const name = personalizationProfile?.name || "there";
    const ageRange = personalizationProfile?.ageRange || "";
    const stressLevel = personalizationProfile?.stressLevel || "";

    // Get recent chat history for context (last 10 conversations for better context)
    const recentChats = await Chat.find({ userId })
      .sort({ timestamp: -1 })
      .limit(10)
      .select("message reply timestamp")
      .lean();

    // Build conversation history context
    let conversationHistory = "";
    if (recentChats.length > 0) {
      const historyMessages = recentChats.reverse().slice(-5).map((chat, idx) => {
        const decryptedMessage = decrypt(chat.message);
        // Truncate long messages to keep context manageable
        const userMsg = decryptedMessage.length > 200 ? decryptedMessage.substring(0, 200) + "..." : decryptedMessage;
        const therapistReply = chat.reply.length > 300 ? chat.reply.substring(0, 300) + "..." : chat.reply;
        return `[Previous Exchange ${idx + 1}]\nUser: ${userMsg}\nTherapist: ${therapistReply}`;
      }).join("\n\n");
      conversationHistory = `\n\n=== Conversation History (for context) ===\n${historyMessages}\n\n=== End of History ===\n\n`;
    }

    // Check if Gemini API key is set
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      console.warn("Gemini API key not set, using fallback response");
      // Use fallback response
      const fallbackReplies = [
        `I'm here for you, ${name}. I understand you're reaching out, and that takes courage. Could you tell me more about what's on your mind today?`,
        `Thank you for sharing that with me, ${name}. It sounds like you're going through something important. How does that make you feel?`,
        `I'm listening, ${name}. Your feelings are valid. Can you help me understand more about your situation?`,
        `That sounds really significant, ${name}. I'm here to support you. What would be most helpful for you right now?`,
      ];
      const reply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      
      // Create blockchain block and save chat
      const block = await createBlock(userId, reply);
      const txHash = block.txHash;
      
      const chat = new Chat({
        userId,
        message: encryptedMessage,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: new Date(),
      });
      await chat.save();
      
      return res.json({
        success: true,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: chat.timestamp,
      });
    }

    // Enhanced system prompt for detailed, therapeutic responses
    const systemPrompt = `You are MindMate, a highly skilled and compassionate AI therapist with expertise in mental health counseling, cognitive behavioral therapy, and emotional support. Your communication style is ${tone.toLowerCase()}, and your primary therapeutic goal is to help the user with: ${goal}.

User Profile:
- Name: ${name}
${ageRange ? `- Age Range: ${ageRange}` : ''}
${stressLevel ? `- Current Stress Level: ${stressLevel}` : ''}
${personalizationProfile?.workType ? `- Work Type: ${personalizationProfile.workType}` : ''}
${personalizationProfile?.dailyActivity ? `- Daily Activity: ${personalizationProfile.dailyActivity}` : ''}

Therapeutic Approach Guidelines:
1. RESPONSE LENGTH: Provide comprehensive, detailed responses (6-12 sentences minimum). Quality therapeutic conversations require depth and thoroughness, not brevity.

2. EMPATHY & VALIDATION: Begin by acknowledging and validating the user's feelings. Show deep understanding of their emotional experience.

3. INSIGHT & ANALYSIS: Offer thoughtful analysis of the situation. Help the user understand underlying patterns, emotions, or thoughts that might be contributing to their concerns.

4. PRACTICAL GUIDANCE: Provide specific, actionable coping strategies, techniques, or exercises that the user can implement. Reference evidence-based therapeutic approaches when appropriate.

5. CONTINUITY OF CARE: Reference previous conversations when relevant to show you remember and care about their ongoing journey. Build on previous discussions.

6. FOLLOW-UP QUESTIONS: Ask 1-2 thoughtful, open-ended questions that encourage deeper reflection and help you understand the user better.

7. TONE & STYLE: Maintain a warm, supportive, professional, and ${tone.toLowerCase()} tone throughout. Be genuine and authentic in your responses.

8. PERSONALIZATION: Adapt your language and examples to be age-appropriate and relevant to the user's context (${ageRange || 'their age range'}, ${personalizationProfile?.workType || 'their work situation'}).

9. EMOTIONAL DEPTH: Don't just address surface-level concerns. Explore the underlying emotions, thoughts, and patterns that might be contributing to their situation.

10. HOPE & ENCOURAGEMENT: End with encouragement and hope, while being realistic. Remind the user of their strengths and progress.

Remember: You are a trusted therapeutic partner. Your responses should be thorough, insightful, and genuinely helpful. Take the time to fully address the user's concerns with depth and care.`;

    // Enhance prompt if crisis is detected
    let enhancedSystemPrompt = systemPrompt;
    if (hasCrisis && crisisLevel) {
      enhancedSystemPrompt = enhancePromptForCrisis(systemPrompt, message, crisisLevel);
    }

    // Build the full conversation prompt with history
    const fullPrompt = `${enhancedSystemPrompt}${conversationHistory}Current Message from User:\n\nUser: ${message}\n\nYour Response as MindMate (be comprehensive, empathetic, and detailed):\n\nTherapist:`;

    // Call Google Gemini API with fallback models
    // Try gemini-2.5-pro first (best quality), then fallback to gemini-2.5-flash if unavailable
    const modelsToTry = [
      "gemini-2.5-pro",
      "gemini-2.5-flash",
      "gemini-2.0-flash",
    ];
    
    let geminiResponse = null;
    let lastError = null;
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
                      text: fullPrompt,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.9,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: model === "gemini-2.5-pro" ? 3072 : 2048,
              },
            }),
          }
        );

        if (response.ok) {
          geminiResponse = response;
          modelUsed = model;
          console.log(`✅ Using model: ${model}`);
          break;
        } else {
          const errorData = await response.json().catch(() => ({}));
          lastError = errorData;
          console.warn(`⚠️ Model ${model} unavailable (${response.status}): ${errorData.error?.message || "Unknown error"}`);
          // Continue to next model
        }
      } catch (fetchError) {
        console.error(`Error with model ${model}:`, fetchError.message);
        lastError = fetchError;
        // Continue to next model
      }
    }

    // If all models failed, use fallback response
    if (!geminiResponse) {
      console.warn("All Gemini models unavailable, using fallback response");
      const reply = `I'm here for you, ${name}. I'm experiencing some technical difficulties with my AI service, but I want you to know that your feelings matter and I'm here to listen. Could you tell me more about what you're going through? Your well-being is important to me.`;
      
      const block = await createBlock(userId, reply);
      const txHash = block.txHash;
      
      const chat = new Chat({
        userId,
        message: encryptedMessage,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: new Date(),
      });
      await chat.save();
      
      return res.json({
        success: true,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: chat.timestamp,
      });
    }

    // At this point, geminiResponse should be valid (we checked above)
    // But double-check just in case
    if (!geminiResponse || !geminiResponse.ok) {
      console.error("Unexpected error: geminiResponse is not valid");
      const reply = `I'm here for you, ${name}. I'm experiencing some technical difficulties, but I want you to know that your feelings matter. Could you tell me more about what you're going through?`;
      
      const block = await createBlock(userId, reply);
      const txHash = block.txHash;
      
      const chat = new Chat({
        userId,
        message: encryptedMessage,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: new Date(),
      });
      await chat.save();
      
      return res.json({
        success: true,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: chat.timestamp,
      });
    }

    const geminiData = await geminiResponse.json();
    
    // Check if we got a valid response
    if (!geminiData.candidates || geminiData.candidates.length === 0) {
      console.warn("Gemini API returned no candidates:", geminiData);
      // Use fallback response
      const reply = `I'm here for you, ${name}. I understand you're reaching out, and that takes courage. Could you tell me more about what's on your mind today?`;
      
      // Still create blockchain block and save chat
      const block = await createBlock(userId, reply);
      const txHash = block.txHash;
      
      const chat = new Chat({
        userId,
        message: encryptedMessage,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: new Date(),
      });
      await chat.save();
      
      return res.json({
        success: true,
        reply,
        mood: sentimentResult.mood,
        moodScore: sentimentResult.score,
        txHash,
        timestamp: chat.timestamp,
      });
    }
    
    const reply =
      geminiData.candidates?.[0]?.content?.parts?.[0]?.text ||
      `I'm here for you, ${name}. Could you tell me more about how you're feeling?`;

    // Create blockchain block for AI response
    const block = await createBlock(userId, reply);
    const txHash = block.txHash;

    // Save chat to database
    const chat = new Chat({
      userId,
      message: encryptedMessage, // Store encrypted
      reply,
      mood: sentimentResult.mood,
      moodScore: sentimentResult.score,
      comparative: sentimentResult.comparative || 0,
      txHash,
      timestamp: new Date(),
    });

    await chat.save();

    // Return response (decrypted message for reference, but stored encrypted)
    res.json({
      success: true,
      reply,
      mood: sentimentResult.mood,
      moodScore: sentimentResult.score,
      comparative: sentimentResult.comparative || 0,
      txHash,
      timestamp: chat.timestamp,
      crisisDetected: hasCrisis,
      crisisLevel: crisisLevel || null,
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to process chat message",
    });
  }
});

export default router;

