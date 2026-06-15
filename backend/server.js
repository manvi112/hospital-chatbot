import express from 'express'
import cors from 'cors'
import Groq from "groq-sdk"
import 'dotenv/config'
import { searchDoctors, getAvailableSlots, bookAppointment, cancelAppointment, tools } from './tools.js'

const app = express()
const port = process.env.PORT || 4000

app.use(express.json())
app.use(cors())

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

let chatHistory = []

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body

    chatHistory.push({ role: "user", content: message })

    const messages = [
      {
        role: "system",
        content: "You are a doctor appointment booking assistant. Only call tools when the user explicitly asks you to perform an action. For questions about past bookings or conversation history, answer from the conversation context without calling any tools."
      },
      ...chatHistory
    ]

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: messages,
      tools: tools,
      tool_choice: "required",
    })

    const responseMessage = response.choices[0].message;

    const toolCalls = responseMessage.tool_calls;

    console.log(toolCalls)

    if (toolCalls) {
      const availableFunctions = {
        searchDoctors: searchDoctors,
        getAvailableSlots: getAvailableSlots,
        bookAppointment: bookAppointment,
        cancelAppointment: cancelAppointment,
      };

      messages.push(responseMessage)

      for (const toolCall of toolCalls) {
        const functionName = toolCall.function.name;
        const functionToCall = availableFunctions[functionName];
        const functionArgs = JSON.parse(toolCall.function.arguments)
        const functionResponse = functionToCall(functionArgs)


        messages.push({
          tool_call_id: toolCall.id,
          role: "tool",
          name: functionName,
          content: JSON.stringify(functionResponse)
        });
      }

      const secondResponse = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: messages
      });

      chatHistory.push({ role: "assistant", content: secondResponse.choices[0].message.content })

      return res.json({ success: true, response: secondResponse.choices[0].message.content })
    }

    chatHistory.push({ role: "assistant", content: responseMessage.content })

    res.json({ success: true, response: responseMessage.content })

    // res.json({ success: true, response })

  } catch (error) {
    res.json({ success: false, error: error.message })
  }
})




app.listen(port, () => console.log('Server started on PORT : ' + port))