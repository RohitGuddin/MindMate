# 🔑 Gemini API Setup Guide

## Issue: Invalid API Key Error

If you're seeing the error: **"I'm sorry, I encountered an error. Please try again."** or **"API key not valid"**, it means your Gemini API key is invalid, expired, or not properly configured.

## ✅ Solution: The App Now Works Without Gemini API!

**Good News**: The app has been updated with **fallback responses**, so it will work even if the Gemini API key is invalid. However, for the full AI therapist experience, you should set up a valid Gemini API key.

## 🚀 Getting a Valid Gemini API Key

### Step 1: Get Your API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy your API key (starts with `AIza...`)

### Step 2: Update Your Backend Configuration

1. Open `backend/.env` file
2. Update the `GEMINI_API_KEY` line:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```
3. Save the file

### Step 3: Restart the Backend

```bash
# Stop the backend (if running)
pkill -f "node.*server.js"

# Start it again
cd backend
npm start
```

## 🔄 Fallback Mode

When the Gemini API is unavailable (invalid key, network issues, etc.), the app will:
- ✅ Still respond to user messages
- ✅ Use empathetic fallback responses
- ✅ Save chat history
- ✅ Create blockchain blocks
- ✅ Track mood and sentiment

The responses will be simpler but still supportive and therapeutic.

## 🧪 Testing Your API Key

Test if your API key works:

```bash
curl -X POST \
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Hello, how are you?"
      }]
    }]
  }'
```

If you get a response with `candidates`, your API key is valid!

**Note**: The app uses `gemini-2.5-flash` model, which is fast and efficient for chat applications.

## ⚠️ Common Issues

### "API key not valid"
- Check that you copied the full key (starts with `AIza`)
- Make sure there are no extra spaces
- Verify the key is active in Google AI Studio

### "API key expired"
- Generate a new key in Google AI Studio
- Update `backend/.env` with the new key
- Restart the backend server

### "Quota exceeded"
- Free tier has rate limits
- Wait a bit and try again
- Consider upgrading to a paid plan

### Still not working?
- Check backend logs: `tail -f /tmp/backend.log`
- Verify `.env` file is in the `backend` directory
- Make sure you restarted the backend after updating `.env`

## 📝 Current Status

- **Fallback Mode**: ✅ Enabled (app works without valid API key)
- **Error Handling**: ✅ Improved (better error messages)
- **API Endpoint**: Using `v1beta` (more stable)
- **User Experience**: App continues to work even with API issues

## 🎯 Next Steps

1. **For Development**: The app works with fallback responses
2. **For Production**: Get a valid Gemini API key for full AI functionality
3. **For Testing**: Try chatting - it should work with fallback responses now!

---

**Note**: The app is now more resilient and will continue working even if the Gemini API has issues. You can always add a valid API key later for the full AI experience!

