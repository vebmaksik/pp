// ChatPhotosContext.jsx
import React, { createContext, useContext, useState } from 'react'

const ChatPhotosContext = createContext()

export const useChatPhotos = () => {
  const context = useContext(ChatPhotosContext)
  if (!context) {
    throw new Error('useChatPhotos must be used within a ChatPhotosProvider')
  }
  return context
}

export const ChatPhotosProvider = ({ children }) => {
  const [chatPhotos, setChatPhotos] = useState({})

  const updateChatPhoto = (chatId, photoUrl) => {
    console.log('🔄 Обновляем фото чата:', chatId, photoUrl ? 'фото загружено' : 'фото удалено')
    setChatPhotos(prev => {
      const newPhotos = {
        ...prev,
        [chatId]: photoUrl
      }
      console.log('📸 Новое состояние фото:', newPhotos)
      return newPhotos
    })
  }

  const getChatPhoto = (chatId) => {
    const photo = chatPhotos[chatId] || null
    console.log('🔍 Получаем фото чата:', chatId, photo ? 'есть фото' : 'нет фото')
    return photo
  }

  const value = {
    chatPhotos,
    updateChatPhoto,
    getChatPhoto
  }

  return (
    <ChatPhotosContext.Provider value={value}>
      {children}
    </ChatPhotosContext.Provider>
  )
}
