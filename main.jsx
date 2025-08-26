// main.jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import './src/index.css'
// ... existing code ...
import Portfolio from './index.jsx'

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
)