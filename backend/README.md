# Chatbot Backend

Express.js backend server for the Gemini chatbot application.

## Features

- ✅ REST API endpoint for chat messages
- ✅ Streaming support for real-time responses
- ✅ Conversation history support
- ✅ Error handling and validation
- ✅ CORS enabled for frontend integration
- ✅ Environment variable configuration

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Add your Gemini API key to `.env`:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. Start the server:
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### POST /api/chat
Send a message and get a response.

**Request:**
```json
{
  "message": "Hello, how are you?",
  "conversationHistory": [
    { "role": "user", "text": "Previous message" },
    { "role": "assistant", "text": "Previous response" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "reply": "I'm doing well, thank you!",
  "timestamp": "2025-11-11T10:00:00.000Z"
}
```

### POST /api/chat/stream
Get streaming responses (Server-Sent Events).

### GET /health
Health check endpoint.

## Environment Variables

- `GEMINI_API_KEY` - Your Google Gemini API key (required)
- `PORT` - Server port (default: 4000)
- `NODE_ENV` - Environment mode (development/production)

## Get API Key

Visit [Google AI Studio](https://makersuite.google.com/app/apikey) to get your Gemini API key.
