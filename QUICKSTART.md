# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB (local or Atlas account)
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

## Setup Steps

### 1. Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env and add your MONGO_URI and GEMINI_API_KEY
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp env.example .env
# Edit .env if needed (usually works with defaults)
npm run dev
```

### 3. Access the App
Open http://localhost:3000 in your browser

## First Time Setup

1. Complete the 12-question onboarding
2. Start chatting with your AI therapist
3. View your dashboard for mood trends and blockchain ledger

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or check Atlas connection string
- Verify MONGO_URI in backend/.env

### Gemini API Errors
- Check your API key is correct
- Verify you have API quota available
- Check internet connection

### Port Conflicts
- Backend default: 5000
- Frontend default: 3000
- Change in .env files if needed

## Features

✅ Personalized AI Therapist
✅ Mood Tracking & Sentiment Analysis
✅ Blockchain Transparency
✅ End-to-End Encryption
✅ Beautiful Dark UI
✅ Dashboard Analytics

Enjoy your AI therapy sessions! 🧠✨

