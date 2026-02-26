// Chat.jsx - ОБНОВЛЕННЫЙ
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import ChatSettingsInline from '../components/ChatSettingsInline'
import EmptyChat from '../components/EmptyChat'
import { useLanguage } from '../context/LanguageContext'

export default function Chat() {
  const { chatId } = useParams()
  const { t } = useLanguage()
  const [showSettings, setShowSettings] = useState(false)

  const mockChatInfo = {
    '1': { id: '1', name: 'Математика', teacherName: 'Петров А.А.', type: 'group', participants: 24, course: 'Математика', createdBy: 'teacher1' },
    '2': { id: '2', name: 'Физика', teacherName: 'Иванов И.И.', type: 'private', participants: 2, course: 'Физика', createdBy: 'teacher2' },
    '3': { id: '3', name: 'Программирование', teacherName: 'Сидоров С.С.', type: 'group', participants: 15, course: 'Программирование', createdBy: 'student2' }
  }

  const chatInfo = chatId ? mockChatInfo[chatId] : null

  return (
    <div className="chat-container chat-fixed-height p-4 bg-gradient-to-br from-blue-50/20 via-purple-50/20 to-pink-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="chat-main max-w-7xl mx-auto bg-transparent"
      >
        <div className="flex gap-4 h-full bg-transparent">
          {/* Список чатов */}
          {(!showSettings || !chatId) && (
            <div className={`${chatId ? 'w-80 hidden md:block' : 'w-full md:w-80'} flex-shrink-0 bg-transparent`}>
              <ChatList />
            </div>
          )}

          {/* Окно чата */}
          <div className="flex-1 min-w-0 bg-transparent">
            {chatId ? (
              <motion.div
                key="chat-window"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="h-full bg-transparent"
              >
                {showSettings ? (
                  <ChatSettingsInline 
                    chatInfo={chatInfo} 
                    onBack={() => setShowSettings(false)}
                  />
                ) : (
                  <ChatWindow 
                    chatId={chatId} 
                    onShowSettings={() => setShowSettings(true)}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty-chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full chat-fade-in bg-transparent"
              >
                <EmptyChat />
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}