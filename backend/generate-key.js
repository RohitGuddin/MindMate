#!/usr/bin/env node

/**
 * Generate a secure encryption key for AES-256
 * Usage: node generate-key.js
 */

import crypto from "crypto";

const key = crypto.randomBytes(32).toString("hex");

console.log("=".repeat(60));
console.log("Generated Secure Encryption Key (AES-256)");
console.log("=".repeat(60));
console.log("");
console.log("Add this to your backend/.env file:");
console.log("");
console.log(`ENCRYPTION_KEY=${key}`);
console.log("");
console.log("⚠️  IMPORTANT:");
console.log("- Keep this key secure and never commit it to version control");
console.log("- Changing this key will make existing encrypted data unreadable");
console.log("- This key must be exactly 64 hexadecimal characters (32 bytes)");
console.log("");
console.log("=".repeat(60));

