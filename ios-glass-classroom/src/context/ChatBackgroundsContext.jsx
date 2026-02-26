// ChatBackgroundsContext.jsx
import React, { createContext, useContext, useState } from 'react'

const ChatBackgroundsContext = createContext()

export const useChatBackgrounds = () => {
  const context = useContext(ChatBackgroundsContext)
  if (!context) {
    throw new Error('useChatBackgrounds must be used within a ChatBackgroundsProvider')
  }
  return context
}

export const ChatBackgroundsProvider = ({ children }) => {
  const [chatBackgrounds, setChatBackgrounds] = useState({})

  const updateChatBackground = (chatId, backgroundUrl) => {
    setChatBackgrounds(prev => ({
      ...prev,
      [chatId]: backgroundUrl
    }))
  }

  const getChatBackground = (chatId) => {
    return chatBackgrounds[chatId] || null
  }

  const removeChatBackground = (chatId) => {
    setChatBackgrounds(prev => {
      const newBackgrounds = { ...prev }
      delete newBackgrounds[chatId]
      return newBackgrounds
    })
  }

  const value = {
    chatBackgrounds,
    updateChatBackground,
    getChatBackground,
    removeChatBackground
  }

  return (
    <ChatBackgroundsContext.Provider value={value}>
      {children}
    </ChatBackgroundsContext.Provider>
  )
}



