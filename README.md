# 🧠 MindMate - AI Therapist Web App

A full-stack AI therapist chat application powered by Google Gemini API, featuring personalized therapy sessions, mood tracking, blockchain transparency, and end-to-end encryption.

## ✨ Features

- **Personalized AI Therapist**: Customized therapy sessions based on user onboarding (12 MCQs)
- **Mood Tracking**: Real-time sentiment analysis with visual mood trends
- **Blockchain Transparency**: Mock blockchain hashing for all AI responses
- **End-to-End Encryption**: AES-256 encryption for user messages
- **Dark Modern UI**: Beautiful ChatGPT-style dark blue interface
- **Dashboard Analytics**: Visual charts and blockchain ledger view

## 🛠️ Tech Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- Google Gemini API
- Sentiment Analysis (sentiment package)
- Crypto (AES-256 encryption, SHA-256 hashing)

### Frontend
- React + Vite
- TailwindCSS
- Framer Motion (animations)
- Recharts (data visualization)
- CryptoJS (encryption)
- React Router

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Google Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd AItherpist
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/mindmate
# Or use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mindmate

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Encryption Key (32 bytes for AES-256)
# Generate a secure key: node generate-key.js
# Format: 64 hex characters (recommended) OR 32+ character string
ENCRYPTION_KEY=mindmate-secret-key-32-bytes!!

# Server Port
PORT=5001
```

**🔐 Encryption Key Setup:**
- The encryption key is used to encrypt user messages in the database
- For production, generate a secure random key: `cd backend && node generate-key.js`
- See `ENCRYPTION.md` for detailed encryption documentation

Start the backend server:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
REACT_APP_ENCRYPTION_KEY=mindmate-secret-key-32-bytes!!
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. MongoDB Setup

#### Option A: Local MongoDB

Install MongoDB locally and ensure it's running:

```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# Start MongoDB from Services
```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGO_URI` in `.env` file

## 📁 Project Structure

```
mindmate-ai-therapist/
│
├── backend/
│   ├── server.js                 # Express server
│   ├── routes/
│   │   ├── chatRoutes.js         # Chat endpoints
│   │   ├── userRoutes.js         # User endpoints
│   │   └── blockchainRoutes.js   # Blockchain endpoints
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Chat.js               # Chat model
│   │   └── Block.js              # Blockchain block model
│   ├── utils/
│   │   ├── encrypt.js            # Encryption utilities
│   │   ├── blockchain.js         # Blockchain utilities
│   │   └── sentiment.js          # Sentiment analysis
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main app component
│   │   ├── pages/
│   │   │   ├── Onboarding.jsx    # Onboarding flow
│   │   │   ├── Chat.jsx          # Chat interface
│   │   │   └── Dashboard.jsx     # Dashboard
│   │   ├── components/
│   │   │   ├── ChatBubble.jsx    # Message bubble
│   │   │   ├── Navbar.jsx        # Navigation
│   │   │   ├── MoodChart.jsx     # Mood visualization
│   │   │   └── BlockchainView.jsx # Blockchain ledger
│   │   ├── utils/
│   │   │   ├── api.js            # API client
│   │   │   └── encryption.js     # Encryption utilities
│   │   └── styles/
│   │       └── globals.css       # Global styles
│   └── package.json
│
└── README.md
```

## 🎯 Usage

1. **Start Backend**: Run `npm start` in the `backend` directory
2. **Start Frontend**: Run `npm run dev` in the `frontend` directory
3. **Open Browser**: Navigate to `http://localhost:3000`
4. **Onboarding**: Complete the 12-question onboarding process
5. **Chat**: Start chatting with your AI therapist
6. **Dashboard**: View mood trends and blockchain ledger

## 📖 How to Use Every Feature

### 1. Authentication & Onboarding

#### Registration
1. Navigate to the Register page
2. Enter your name, email, and password
3. Click "Register" to create your account
4. You'll be automatically redirected to the onboarding process

#### Login
1. Go to the Login page
2. Enter your email and password
3. Click "Login" to access your account
4. You'll be redirected to the Chat page if onboarding is complete, or to Onboarding if not

#### Onboarding Questionnaire
1. After registration, you'll see 12 questions about:
   - Age range
   - Work type
   - Daily activity
   - Communication tone preference
   - Mental health goals
   - Stress levels
   - Sleep quality
   - Social support
   - Therapy experience
   - Preferred help areas
   - Response style
   - Check-in frequency
2. Answer all questions to personalize your AI therapist
3. Click "Complete Onboarding" to finish
4. Your answers are saved and used to customize AI responses

### 2. Chat with AI Therapist

#### Starting a Conversation
1. Navigate to the Chat page from the navigation bar
2. You'll see a welcome message from MindMate
3. Type your message in the input field at the bottom
4. Press Enter or click the Send button to send your message
5. The AI will respond with personalized, detailed therapeutic guidance

#### Features
- **Personalized Responses**: AI uses your onboarding profile to tailor responses
- **Context Awareness**: AI remembers recent conversation history
- **Crisis Detection**: Automatically detects crisis keywords and shows safety alerts
- **Mood Tracking**: Each message is analyzed for sentiment (Positive, Negative, Neutral)
- **Encryption**: Your messages are encrypted before being stored
- **Blockchain Transparency**: All AI responses are hashed and stored in a blockchain ledger

#### Safety Features
- If you mention crisis keywords (suicide, self-harm, etc.), a safety alert appears
- The alert provides helpline information and resources
- AI responses are enhanced to be more crisis-aware when needed

#### Disclaimer
Below the chat input, you'll see a disclaimer: "⚠️ This is AI-generated guidance for informational purposes only. Please consult a licensed mental health professional for severe concerns or crisis situations."

### 3. Dashboard Overview

Access the Dashboard from the navigation bar to see:
- **Stats Cards**: Total chats, positive/negative/neutral mood counts
- **Mood Trends Chart**: Visual representation of your emotional journey
- **Blockchain Ledger**: Transparent record of all AI responses

### 4. Emotion Section

Navigate to the "Emotion" tab in the Dashboard to access:

#### Current Mood Meter
- Displays your current emotional state with an animated emoji
- Color-coded visualization (green = positive, red = negative, yellow = neutral)
- Updates based on your recent chat interactions

#### Reflection Insights
- **3D Pie Chart**: Shows mood distribution (Positive, Negative, Neutral)
- **Animated Emoji Bar**: Visual representation of emotional states
  - 😔 = Low (negative mood)
  - 😐 = Neutral (balanced mood)
  - 🙂 = Calm (slightly positive)
  - 😊 = Positive (good mood)
  - 😄 = Happy (very positive mood)
- **Summary Message**: Personalized reflection based on your mood patterns

#### Emotional Journey Chart
- Line chart showing mood trends over time
- Interactive tooltips with detailed information
- Helps identify patterns in your emotional well-being

#### Daily Reflection Summary
- Available after 10+ messages
- Click "View Reflection Summary" button
- Provides insights into your emotional patterns
- Offers personalized recommendations

### 5. Gratitude Journal

Navigate to the "Gratitude" tab in the Dashboard:

1. **Writing Entries**:
   - Click on the input fields
   - Write 3 things you're grateful for today
   - Click "Save Gratitude" to store your entry
   - Entries are saved locally in your browser

2. **Viewing Past Entries**:
   - Scroll down to see your last saved gratitude entries
   - Each entry shows the date and your three gratitude items
   - Helps maintain a positive mindset

3. **Benefits**:
   - Promotes positive thinking
   - Tracks your gratitude over time
   - Encourages daily reflection

### 6. Weekly Report

Navigate to the "Weekly Report" tab in the Dashboard:

#### Features
- **7-Day Mood Trend Chart**: Visual representation of your mood over the past week
- **Progress Cards**: Shows improvements in:
  - Stress Reduction (percentage decrease)
  - Confidence Increase (percentage increase)
  - Stability Improvement (percentage increase)
- **Comparative Analysis**: Compares current week with previous week
- **Insightful Messages**: Personalized feedback about your emotional progress

#### Understanding the Data
- Positive mood scores indicate better emotional well-being
- Negative scores suggest areas needing attention
- Progress cards only appear when there's measurable improvement

### 7. Breathing Exercise

Navigate to the "Breathing" tab in the Dashboard:

#### Starting a Session
1. **Choose Duration**: Select from 30s, 60s, 90s, or 120s (default: 30s)
2. **Click "Start"**: Begin your breathing session
3. **Follow the Animation**: Watch the expanding/contracting circle
4. **Follow Instructions**: 
   - "Inhale..." - Breathe in slowly
   - "Hold..." - Hold your breath
   - "Exhale..." - Breathe out slowly
5. **Timer**: Watch the countdown timer
6. **Stop Anytime**: Click "Stop" to end the session early

#### After Session
- See a completion message
- Click "Start New Session" to begin again
- Helps reduce stress and anxiety

### 8. BioSync - Mind-Body Tracker

Navigate to the "BioSync" tab in the Dashboard:

#### Mind-Body Sync Score
- **0-100% Score**: Overall synchronization between mind and body
- **Color Coding**:
  - Green (80%+): Excellent Sync
  - Yellow (60-79%): Good Sync
  - Red (<60%): Needs Attention
- **Animated Display**: Pulsing animation shows your current score

#### Health Metrics
- **Heart Rate**: Average BPM (60-85 range)
- **Sleep Hours**: Average sleep duration (6-8.5 hours)
- **Stress Level**: Percentage (20-80 range)

#### 7-Day Health Trends
- **Multi-line Chart**: Shows all three metrics over the past week
- **Interactive Tooltips**: Hover to see detailed daily data
- **Color-coded Lines**:
  - Red: Heart Rate
  - Blue: Sleep Hours
  - Yellow: Stress Level

#### Insight Messages
- Personalized feedback based on your sync score
- Recommendations for improving mind-body connection
- Encouragement and guidance

**Note**: Currently uses mock data. Ready for integration with Google Fit, Apple HealthKit, or other health tracking APIs.

### 9. Therapy Twin

Navigate to the "Therapy Twin" tab in the Dashboard:

#### Creating Your Twin
1. Click "Create Therapy Twin" button
2. Wait for the twin to be generated (1-2 seconds)
3. Your twin will have:
   - A name: "MindMate Twin"
   - Traits: calm, thoughtful, curious
   - A motto: "Understanding yourself is the first step to healing."

#### Chatting with Your Twin
1. **Ask Questions**: Type any question or reflection
2. **Get Personalized Answers**: Twin uses your onboarding data to answer
3. **Ask About Yourself**: Try asking:
   - "Tell me about myself"
   - "What's my name?"
   - "What's my goal?"
   - "What do I do?"
   - "My stress level?"
4. **Reflective Conversations**: Twin helps you reflect on your thoughts and emotions

#### Features
- **Context-Aware Responses**: Detects emotional keywords and responds appropriately
- **Profile Integration**: Answers questions using your onboarding data
- **Reflective Prompts**: Encourages self-discovery through questions
- **Real-time Chat**: Instant responses with loading indicators

### 10. Navigation & Logout

#### Navigation Bar
- **Chat**: Access your AI therapist conversations
- **Dashboard**: View all insights and features
- **User Profile**: See your name and communication preferences
- **Logout**: Click to securely log out of your account

#### Logout
1. Click the "Logout" button in the navigation bar
2. You'll be redirected to the login page
3. Your session is cleared
4. You'll need to log in again to access your account

### 11. Blockchain Ledger

View in the Dashboard Overview tab:

#### Features
- **Transparency**: Every AI response is hashed and stored
- **Immutable Record**: Cannot be altered or deleted
- **Transaction History**: See all AI responses with timestamps
- **Hash Verification**: Each block contains a unique hash

#### Understanding the Ledger
- Each block represents an AI response
- Blocks are linked together (blockchain)
- Provides transparency and trust in AI responses

### 12. Safety & Privacy

#### Data Encryption
- All user messages are encrypted using AES-256 encryption
- Encryption key is stored securely
- Only you can decrypt your messages

#### Crisis Detection
- Automatic detection of crisis keywords
- Safety alerts with helpline information
- Enhanced AI responses for crisis situations

#### Privacy
- Your data is stored securely in MongoDB
- Messages are encrypted before storage
- Only you can access your personal data

## 🎯 Tips for Best Experience

1. **Be Honest**: The more honest you are, the better the AI can help you
2. **Regular Check-ins**: Use the app daily for best results
3. **Complete Onboarding**: Answer all questions for personalized experience
4. **Use All Features**: Explore Gratitude Journal, Breathing Exercises, and Weekly Reports
5. **Track Progress**: Review your Dashboard regularly to see improvements
6. **Ask Questions**: Don't hesitate to ask your Therapy Twin about yourself
7. **Practice Breathing**: Use breathing exercises when feeling stressed
8. **Write Gratitude**: Daily gratitude practice improves mental well-being

## 🔒 Security Best Practices

1. **Keep Your Password Secure**: Use a strong, unique password
2. **Don't Share Credentials**: Never share your login information
3. **Log Out on Shared Devices**: Always log out when using public computers
4. **Check Your Data**: Review your Dashboard regularly
5. **Report Issues**: Contact support if you notice any security concerns

## 🔒 Security Features

- **AES-256 Encryption**: All user messages are encrypted before storage
- **Blockchain Hashing**: All AI responses are hashed and stored in a blockchain ledger
- **Privacy-First**: User data is stored securely with encryption

## 📊 API Endpoints

### User Routes
- `POST /api/users/onboard` - Create/update user with onboarding data
- `GET /api/users/:userId` - Get user profile

### Chat Routes
- `POST /api/chat` - Send a message and get AI response
- `GET /api/chat/:userId` - Get chat history for a user

### Blockchain Routes
- `GET /api/blockchain/:userId` - Get blockchain ledger for a user

## 🎨 Customization

### Personalization
The AI therapist adapts based on:
- Age range
- Work type
- Daily activity
- Communication tone preference
- Mental health goals
- Stress level
- And more...

### UI Themes
Modify `tailwind.config.js` to customize colors and themes.

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check firewall settings if using Atlas

### Gemini API Error
- Verify your API key is correct
- Check API quota limits
- Ensure you have internet connection

### Port Already in Use
- Change `PORT` in backend `.env` file
- Update `VITE_API_URL` in frontend `.env` file

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for mental health awareness

