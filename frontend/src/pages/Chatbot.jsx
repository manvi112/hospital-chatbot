import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const Chatbot = () => {

  const [message, setMessage] = useState('')
  const [messageHistory, setMessageHistory] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const chatMessage = {
    message
  }

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault()

      const response = await axios.post(backendUrl + '/api/chat', chatMessage)
      if (response.data.success) {
        const assistantReply = response.data.response
        setMessageHistory(prev => [...prev, { role: 'user', content: message }, { role: 'assistant', content: assistantReply }])
      } else {
        console.log(response.data.response)
      }
    } catch (error) {
      console.log(error)
    }
  }



  return (
    <>
      <form onSubmit={onSubmitHandler}>
        <input value={message} onChange={(e) => setMessage(e.target.value)} />
        <button type='submit'>SEND</button>
      </form>

      {messageHistory.map((msg, index) => (
        <div key={index}>{msg.role}: {msg.content}</div>
      ))}
    </>
  )
}

export default Chatbot
