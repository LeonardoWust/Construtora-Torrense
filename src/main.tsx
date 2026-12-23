import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Movimento só para quem não pediu redução de movimento no sistema.
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('hb-motion')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
