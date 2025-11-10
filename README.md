# Gemini Chatbot (React + Express)

A full-stack chat application powered by Google's Gemini AI, built with React frontend and Express.js backend.

## Features

- 🤖 Google Gemini AI integration
- 💬 Real-time chat interface
- 🔄 Conversation history support
- ⚡ Streaming responses (optional)
- 🎨 Modern, responsive UI
- 🔒 Secure API key handling

## Structure

- `backend/` - Express.js server with Gemini API integration
- `client/` - React (Vite) frontend with chat UI
- `server/` - Legacy server folder (can be removed)

## Quick Start

### 1. Setup Backend

```bash
cd backend
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm install
npm start
```

Server runs on http://localhost:4000

### 2. Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on http://localhost:5173

### 3. Get Your API Key

Visit [Google AI Studio](https://makersuite.google.com/app/apikey) to get your free Gemini API key.

## API Endpoints

- `POST /api/chat` - Send message and get response
- `POST /api/chat/stream` - Get streaming responses (SSE)
- `GET /health` - Health check

## Tech Stack

**Frontend:**
- React 18
- Vite
- Modern CSS with dark theme

**Backend:**
- Express.js
- Google Generative AI SDK
- CORS enabled
- Environment variable configuration

## Security Notes

⚠️ **Important:** Never commit your `.env` file or expose your API key in client-side code. The backend acts as a secure proxy to protect your API key.

## Development Tips

**Watch mode for backend:**
```bash
cd backend
npm run dev
```

**Build frontend for production:**
```bash
cd client
npm run build
```

## Next Steps

- [ ] Add user authentication
- [ ] Implement message persistence (database)
- [ ] Add rate limiting
- [ ] Deploy to production (Vercel, Railway, etc.)
- [ ] Add file upload support
- [ ] Implement chat history sidebar
