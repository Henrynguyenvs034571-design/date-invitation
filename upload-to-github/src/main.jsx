import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { config } from './config.js'

document.title = config.siteTitle

if (import.meta.env.DEV && JSON.stringify(config).includes('[INSERT')) {
  console.warn('💌 Some placeholders in src/config.js still say [INSERT …] — personalize them before deploying.')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
