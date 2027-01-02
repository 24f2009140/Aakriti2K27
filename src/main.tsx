import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { GlitchCursor } from './components/GlitchCursor.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlitchCursor />
    <App />
  </StrictMode>,
)
