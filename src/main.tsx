import React from 'react'
import ReactDOM from 'react-dom/client'
import AIChatInterface from '../ai-chat-interface.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AIChatInterface />
  </React.StrictMode>,
)