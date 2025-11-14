import crypto from "crypto";

const ALGORITHM = "aes-256-cbc";
const IV_LENGTH = 16; // For AES, this is always 16

// Get encryption key from environment variable
// Can be a hex string (64 chars = 32 bytes) or a regular string (padded/truncated to 32 bytes)
function getEncryptionKey() {
  const key = process.env.ENCRYPTION_KEY || "mindmate-secret-key-32-bytes!!";
  
  // If it's a hex string (64 characters), convert it to bytes
  if (key.length === 64 && /^[0-9a-fA-F]+$/.test(key)) {
    return Buffer.from(key, "hex");
  }
  
  // Otherwise, use the string directly (pad or truncate to 32 bytes)
  const keyBuffer = Buffer.from(key, "utf8");
  if (keyBuffer.length === 32) {
    return keyBuffer;
  }
  
  // Pad or truncate to exactly 32 bytes
  const finalKey = Buffer.alloc(32);
  keyBuffer.copy(finalKey, 0, 0, Math.min(keyBuffer.length, 32));
  return finalKey;
}

const SECRET_KEY = getEncryptionKey();

/**
 * Encrypts text using AES-256-CBC
 */
export function encrypt(text) {
  try {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);
    
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    
    return iv.toString("hex") + ":" + encrypted;
  } catch (error) {
    console.error("Encryption error:", error);
    return text; // Return original text if encryption fails
  }
}

/**
 * Decrypts text using AES-256-CBC
 */
export function decrypt(encryptedText) {
  try {
    // If the text doesn't contain ":", it might not be encrypted
    if (!encryptedText.includes(":")) {
      return encryptedText;
    }
    
    const parts = encryptedText.split(":");
    const iv = Buffer.from(parts.shift(), "hex");
    const encrypted = parts.join(":");
    
    const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, iv);
    
    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");
    
    return decrypted;
  } catch (error) {
    console.error("Decryption error:", error);
    return encryptedText; // Return original if decryption fails
  }
}

