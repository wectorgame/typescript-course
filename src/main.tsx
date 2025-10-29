import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import TW from 'text-width'

const width = TW.width('Hello', { style: 'normal' })

// declare const VARIABLE: string

declare global {
  interface Window {
    VARIABLE: string
  }
}

const window1 = window.VARIABLE

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
