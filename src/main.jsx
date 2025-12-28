import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'  // CSS import important hai
import App from './App'

// Bootstrap CSS import (yeh zaroori hai)
import 'bootstrap/dist/css/bootstrap.min.css';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)