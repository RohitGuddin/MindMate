# 🔐 Encryption Setup Guide

## Overview

MindMate uses **AES-256-CBC encryption** to protect user messages stored in the database. All user messages are encrypted before being saved and decrypted when retrieved.

## Encryption Key Configuration

### Current Setup

The encryption key is stored in `backend/.env` as `ENCRYPTION_KEY`.

### Key Formats Supported

The encryption utility supports two key formats:

1. **Hex String (Recommended)**: 64 hexadecimal characters (32 bytes)
   - Example: `3b1d498462752a6e55c8b94539206d5e24dcc0fc63c2ac2d505c3d531e785fdc`
   - Most secure option

2. **Regular String**: Any string (will be padded/truncated to 32 bytes)
   - Example: `mindmate-secret-key-32-bytes!!`
   - Must be at least 32 characters for best security

### Generate a New Encryption Key

#### Option 1: Using the provided script
```bash
cd backend
node generate-key.js
```

#### Option 2: Using Node.js directly
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### Option 3: Using OpenSSL
```bash
openssl rand -hex 32
```

### Update Encryption Key

1. Generate a new key using one of the methods above
2. Update `backend/.env`:
   ```env
   ENCRYPTION_KEY=your_new_64_character_hex_key_here
   ```
3. **⚠️ IMPORTANT**: Changing the encryption key will make all existing encrypted data in the database unreadable. Only change it if:
   - You're starting fresh (no existing data)
   - You've backed up and migrated existing data
   - You're rotating keys for security reasons (requires data migration)

## How Encryption Works

### Backend Encryption Flow

1. **User sends message** → Frontend → Backend API
2. **Backend encrypts** → Message encrypted using AES-256-CBC
3. **Storage** → Encrypted message saved to MongoDB
4. **Retrieval** → Encrypted message decrypted when fetched
5. **Response** → Decrypted message sent to frontend

### Encryption Details

- **Algorithm**: AES-256-CBC
- **Key Size**: 32 bytes (256 bits)
- **IV (Initialization Vector)**: Random 16 bytes per message
- **Format**: `IV:EncryptedData` (both in hex)

### Security Notes

✅ **What's Encrypted**:
- User messages stored in the database
- Messages are encrypted at rest in MongoDB

⚠️ **What's NOT Encrypted**:
- Messages in transit (use HTTPS in production)
- AI therapist responses (stored in plain text)
- User metadata and profile information

🔒 **Production Recommendations**:
1. Use a strong, randomly generated hex key (64 characters)
2. Store the key securely (environment variables, secret management)
3. Never commit the key to version control
4. Use HTTPS for all API communications
5. Consider implementing message encryption in transit as well
6. Regularly rotate encryption keys (with proper data migration)

## Frontend Encryption (Optional)

The frontend includes encryption utilities (`frontend/src/utils/encryption.js`) but they are currently **not used** in the chat flow. Messages are sent unencrypted over HTTPS to the backend, where they are encrypted before storage.

If you want to implement client-side encryption:
1. Update `frontend/.env` with the same encryption key
2. Encrypt messages in the frontend before sending
3. Update backend to handle pre-encrypted messages
4. Note: This requires using the same encryption method on both sides

## Troubleshooting

### "Decryption error" in logs
- Check that `ENCRYPTION_KEY` is set correctly in `backend/.env`
- Ensure the key hasn't changed since data was encrypted
- Verify the key format (hex or string)

### Messages not decrypting
- Verify the encryption key matches the one used to encrypt
- Check database for corrupted encrypted data
- Ensure the encryption utility is working correctly

### Key rotation
If you need to rotate the encryption key:
1. Export all encrypted data
2. Decrypt using the old key
3. Generate a new key
4. Re-encrypt with the new key
5. Update the database
6. Update `ENCRYPTION_KEY` in `.env`

## Current Encryption Key Status

Your current encryption key in `backend/.env`:
- Format: String (32 characters)
- Status: ✅ Working
- Security: ⚠️ Consider generating a random hex key for production

To check your current key:
```bash
cd backend
grep ENCRYPTION_KEY .env
```

---

**Remember**: Keep your encryption key secure and never share it publicly!

