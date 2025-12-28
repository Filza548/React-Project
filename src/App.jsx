// export default App
import React from 'react'
import './index.css'  // ✅ Yahan Tailwind + Bootstrap hai
import './App.css'  // ← Isko comment out kar sakte hain

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App