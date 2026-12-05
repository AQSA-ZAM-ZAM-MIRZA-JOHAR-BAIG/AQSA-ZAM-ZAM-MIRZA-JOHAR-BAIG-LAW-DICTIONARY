import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Keep fallback metadata for the initial HTML response. Route metadata takes over once React starts.
document.head.querySelectorAll('[data-shell-metadata]').forEach((tag) => tag.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
