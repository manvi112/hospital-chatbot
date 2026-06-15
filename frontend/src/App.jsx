import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Chatbot from './pages/Chatbot'

const App = () => {
  return (
    <Routes>
      <Route path='/chat' element={<Chatbot />} />
    </Routes>
  )
}

export default App
