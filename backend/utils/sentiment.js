import Sentiment from "sentiment";

const sentiment = new Sentiment();

/**
 * Analyzes sentiment of a text and returns mood label and score
 * Uses both raw score and comparative score for better accuracy
 */
export function analyzeSentiment(text) {
  try {
    const result = sentiment.analyze(text);
    const score = result.score;
    const comparative = result.comparative || 0;
    
    // Use comparative score (normalized by text length) for more accurate detection
    // Comparative is better for shorter messages
    // For longer messages, also consider the raw score
    
    let moodLabel = "Neutral";
    
    // Check for therapeutic/help-seeking phrases that might have positive words
    // but indicate negative emotional state
    const negativeEmotionWords = [
      'anxious', 'worried', 'stressed', 'depressed', 'sad', 'upset', 'unhappy',
      'struggling', 'difficult', 'hard', 'problem', 'issues', 'concern', 'concerned',
      'fear', 'afraid', 'scared', 'nervous', 'overwhelmed', 'frustrated', 'angry',
      'lonely', 'hurt', 'pain', 'suffering', 'terrible', 'awful', 'bad', 'worst',
      'hate', 'disappointed', 'hopeless', 'helpless', 'lost', 'confused'
    ];
    const hasNegativeEmotions = negativeEmotionWords.some(word => 
      text.toLowerCase().includes(word)
    );
    
    // Check for help-seeking context (asking for help, support, etc.)
    const helpSeekingPatterns = [
      /\bneed help\b/i,
      /\bneed support\b/i,
      /\bneed someone\b/i,
      /\bneed to talk\b/i,
      /\basking for help\b/i,
      /\blooking for help\b/i,
      /\bseeking help\b/i,
      /\bwant to talk\b/i,
      /\bsomeone to talk\b/i
    ];
    const isHelpSeeking = helpSeekingPatterns.some(pattern => pattern.test(text));
    
    // More sensitive thresholds
    // Primary classification based on comparative score (better for short messages)
    if (comparative > 0.25) {
      // Only mark as positive if no negative emotions and not help-seeking
      if (!hasNegativeEmotions && !isHelpSeeking && score > 1) {
        moodLabel = "Positive";
      } else if (hasNegativeEmotions || isHelpSeeking) {
        moodLabel = "Negative";
      } else {
        moodLabel = "Positive";
      }
    } else if (comparative < -0.15 || score < -0.5) {
      moodLabel = "Negative";
    } else if (hasNegativeEmotions || isHelpSeeking) {
      // Override: if negative emotions or help-seeking, mark as negative
      moodLabel = "Negative";
    } else if (score > 2 && !hasNegativeEmotions && !isHelpSeeking) {
      // Strong positive score without negative context
      moodLabel = "Positive";
    }
    
    // Final override for very strong sentiments
    if (score >= 5 && !hasNegativeEmotions && !isHelpSeeking) {
      moodLabel = "Positive";
    } else if (score <= -1 || hasNegativeEmotions) {
      moodLabel = "Negative";
    }
    
    return {
      mood: moodLabel,
      score: score,
      comparative: comparative,
    };
  } catch (error) {
    console.error("Sentiment analysis error:", error);
    return {
      mood: "Neutral",
      score: 0,
      comparative: 0,
    };
  }
}

