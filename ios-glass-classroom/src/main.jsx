import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { BackgroundProvider } from "./context/BackgroundContext"

ReactDOM.createRoot(document.getElementById('root')).render(
  <BackgroundProvider>
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
  </BackgroundProvider>
)
