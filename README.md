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

