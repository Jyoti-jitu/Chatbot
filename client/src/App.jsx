import React from 'react'
import Chat from './Chat'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🤖 Gemini Chatbot</h1>
        <p>Chat with Google's Gemini AI</p>
      </header>
      <main>
        <Chat />
      </main>
    </div>
  )
}
