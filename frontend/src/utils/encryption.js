import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.REACT_APP_ENCRYPTION_KEY || "mindmate-secret-key-32-bytes!!";

/**
 * Encrypts text using AES
 */
export function encrypt(text) {
  try {
    return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
  } catch (error) {
    console.error("Encryption error:", error);
    return text;
  }
}

/**
 * Decrypts text using AES
 */
export function decrypt(encryptedText) {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8) || encryptedText;
  } catch (error) {
    console.error("Decryption error:", error);
    return encryptedText;
  }
}

