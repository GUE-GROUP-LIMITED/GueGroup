import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import "./css/native-animate.css";
import './css/site-theme.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
