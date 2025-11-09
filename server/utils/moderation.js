// utils/moderation.js
/**
 * Simple text moderation filter
 * Checks for inappropriate words and phrases
 * Returns { isClean: boolean, reason: string }
 */

const inappropriateWords = [
  // Profanity (common English)
  'damn', 'hell', 'crap', 'stupid', 'idiot', 'fool',
  // Negative/hateful terms
  'hate', 'kill', 'die', 'stupid', 'dumb',
  // Spam patterns
  'click here', 'buy now', 'free money', 'get rich',
  // Keep it simple - can be expanded
];

const inappropriatePhrases = [
  'you are stupid',
  'i hate you',
  'go to hell',
  'shut up',
];

/**
 * Check if text contains inappropriate content
 * @param {string} text - Text to check
 * @returns {object} - { isClean: boolean, reason: string }
 */
const moderateText = (text) => {
  if (!text || typeof text !== 'string') {
    return { isClean: true, reason: '' };
  }

  const lowerText = text.toLowerCase().trim();
  
  // Check for inappropriate words
  for (const word of inappropriateWords) {
    // Use word boundaries to avoid false positives
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(lowerText)) {
      return {
        isClean: false,
        reason: `Please keep your content respectful. The word "${word}" is not allowed.`
      };
    }
  }

  // Check for inappropriate phrases
  for (const phrase of inappropriatePhrases) {
    if (lowerText.includes(phrase)) {
      return {
        isClean: false,
        reason: 'Please keep your content respectful and positive.'
      };
    }
  }

  // Check for excessive caps (shouting)
  const capsRatio = (lowerText.match(/[A-Z]/g) || []).length / lowerText.length;
  if (capsRatio > 0.5 && lowerText.length > 10) {
    return {
      isClean: false,
      reason: 'Please avoid using excessive capital letters.'
    };
  }

  // Check for excessive special characters (potential spam)
  const specialCharRatio = (lowerText.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g) || []).length / lowerText.length;
  if (specialCharRatio > 0.3 && lowerText.length > 20) {
    return {
      isClean: false,
      reason: 'Please keep your content clean and respectful.'
    };
  }

  return { isClean: true, reason: '' };
};

module.exports = { moderateText };

