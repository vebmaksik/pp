// ChatWindow.jsx
import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Send, Paperclip, Smile, MoreVertical, User, Settings, Trash2, Crown, Reply, Copy, Pin, Edit, Check, CheckCheck } from 'lucide-react'
import { useChatPhotos } from '../context/ChatPhotosContext'
import { useChatBackgrounds } from '../context/ChatBackgroundsContext'
import { useTheme } from '../context/ThemeContext'

// Mock данные сообщений
const mockMessages = {
  '1': [
    {
      id: 1,
      sender: 'Преподаватель',
      senderId: 'teacher1',
      text: 'Добрый день! Напоминаю, что завтра контрольная работа по теме "Производные"',
      time: '10:30',
      isMe: false,
      isRead: true
    },
    {
      id: 2,
      sender: 'Я',
      senderId: 'currentUser',
      text: 'Хорошо, спасибо за напоминание! Будем готовиться',
      time: '10:32',
      isMe: true,
      isRead: true
    },
    {
      id: 3,
      sender: 'Иван Петров',
      senderId: 'student1',
      text: 'А какие именно разделы будут в контрольной?',
      time: '10:35',
      isMe: false,
      isRead: false
    }
  ],
  '2': [
    {
      id: 1,
      sender: 'Иванов И.И.',
      senderId: 'teacher2',
      text: 'Здравствуйте! Пришлите, пожалуйста, ваше домашнее задание до конца дня',
      time: '09:15',
      isMe: false,
      isRead: true
    },
    {
      id: 2,
      sender: 'Я',
      senderId: 'currentUser',
      text: 'Добрый день! Обязательно отправлю сегодня вечером',
      time: '09:20',
      isMe: true,
      isRead: false
    }
  ],
  '3': [
    {
      id: 1,
      sender: 'Мария Сидорова',
      senderId: 'student2',
      text: 'Кто разобрался с последней задачей по программирования?',
      time: 'Вчера',
      isMe: false,
      isRead: true
    },
    {
      id: 2,
      sender: 'Алексей',
      senderId: 'student3',
      text: 'Я сделал, но не уверен что правильно. Можем обсудить?',
      time: 'Вчера',
      isMe: false,
      isRead: false
    }
  ]
}

// Mock данные информации о чате
const mockChatInfo = {
  '1': {
    id: '1',
    name: 'Математика',
    teacherName: 'Петров А.А.',
    type: 'group',
    participants: 24,
    course: 'Математика',
    createdBy: 'teacher1' // ID создателя чата
  },
  '2': {
    id: '2',
    name: 'Физика',
    teacherName: 'Иванов И.И.',
    type: 'private',
    participants: 2,
    course: 'Физика',
    createdBy: 'teacher2'
  },
  '3': {
    id: '3',
    name: 'Программирование',
    teacherName: 'Сидоров С.С.',
    type: 'group',
    participants: 15,
    course: 'Программирование',
    createdBy: 'student2'
  }
}

// Текущий пользователь (в реальном приложении это будет из контекста/авторизации)
const CURRENT_USER_ID = 'currentUser'

export default function ChatWindow({ chatId, onBack, onShowSettings }) {
  const { getChatPhoto } = useChatPhotos()
  const { getChatBackground } = useChatBackgrounds()
  const { isDark } = useTheme()
  const { chatId: paramChatId } = useParams()
  const currentChatId = chatId || paramChatId
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [messageToDelete, setMessageToDelete] = useState(null)
  const [contextMenu, setContextMenu] = useState(null)
  
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Обновляем сообщения при изменении чата
  useEffect(() => {
    setMessages(mockMessages[currentChatId] || [])
  }, [currentChatId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Закрытие контекстного меню при клике вне его
  useEffect(() => {
    const handleClickOutside = () => {
      setContextMenu(null)
    }

    if (contextMenu) {
      const timeoutId = setTimeout(() => {
        document.addEventListener('click', handleClickOutside)
      }, 100)
      
      return () => {
        clearTimeout(timeoutId)
        document.removeEventListener('click', handleClickOutside)
      }
    }
  }, [contextMenu])

  // Глобальная обработка для предотвращения стандартного контекстного меню
  useEffect(() => {
    const handleGlobalContextMenu = (e) => {
      const messageElement = e.target.closest('[data-message-id]')
      if (messageElement) {
        const messageId = parseInt(messageElement.getAttribute('data-message-id'))
        const message = messages.find(msg => msg.id === messageId)
        
        if (message && canDeleteMessage(message)) {
          const chatContainer = messageElement.closest('.flex-1.overflow-y-auto') || 
                               messageElement.closest('.overflow-y-auto') || 
                               messageElement.closest('[class*="overflow"]') ||
                               document.querySelector('.flex-1.overflow-y-auto')
          
          const chatRect = chatContainer ? chatContainer.getBoundingClientRect() : { 
            left: 0, 
            right: window.innerWidth, 
            top: 0, 
            bottom: window.innerHeight 
          }
          
          const messageRect = messageElement.getBoundingClientRect()
          const isOwnMessage = message?.isMe || false
          
          let x, y
          
          if (isOwnMessage) {
            x = messageRect.left + (messageRect.width / 2) - 130 // чуть шире меню
            // фиксируем по Y в верхней линии контейнера (0 по Y в пределах чата)
            y = chatRect.top + 8
          } else {
            x = messageRect.right + 10
            y = chatRect.top + 8
          }
          
          // Ограничиваем положение в пределах окна
          const menuWidth = 260
          const menuHeight = 240
          
          if (x + menuWidth > window.innerWidth) {
            x = window.innerWidth - menuWidth - 8
          }
          if (x < 8) {
            x = 8
          }

          // сохраняем координаты относительно viewport, потому что меню теперь fixed
          setTimeout(() => {
            setContextMenu({
              message,
              x: Math.round(x),
              y: Math.round(y),
              menuWidth,
              menuHeight
            })
          }, 0)
        }
        
        e.preventDefault()
        e.stopPropagation()
      }
    }

    document.addEventListener('contextmenu', handleGlobalContextMenu, true)
    return () => document.removeEventListener('contextmenu', handleGlobalContextMenu, true)
  }, [messages, contextMenu])


  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!message.trim()) return

    const newMessage = {
      id: messages.length + 1,
      sender: 'Я',
      senderId: CURRENT_USER_ID,
      text: message,
      time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    }

    setMessages([...messages, newMessage])
    setMessage('')
  }

  // Проверка прав на удаление сообщения
  const canDeleteMessage = (message) => {
    const chatInfo = mockChatInfo[currentChatId]
    
    if (chatInfo?.createdBy === CURRENT_USER_ID) {
      return true
    }
    
    if (message.senderId === CURRENT_USER_ID) {
      return true
    }
    
    return false
  }

  const handleDeleteMessage = (messageId) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId))
    setMessageToDelete(null)
    setContextMenu(null)
  }

  // Функции для контекстного меню
  const handleContextMenu = (e, message) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (canDeleteMessage(message)) {
      const chatContainer = e.currentTarget.closest('.flex-1.overflow-y-auto') || 
                           e.currentTarget.closest('.overflow-y-auto') || 
                           e.currentTarget.closest('[class*="overflow"]') ||
                           document.querySelector('.flex-1.overflow-y-auto')
      
      const chatRect = chatContainer ? chatContainer.getBoundingClientRect() : { 
        left: 0, 
        right: window.innerWidth, 
        top: 0, 
        bottom: window.innerHeight 
      }
      
      const messageRect = e.currentTarget.getBoundingClientRect()
      const isOwnMessage = message?.isMe || false
      
      let x, y
      
      if (isOwnMessage) {
        x = messageRect.left + (messageRect.width / 2) - 130
        y = chatRect.top + 8
      } else {
        x = messageRect.right + 10
        y = chatRect.top + 8
      }
      
      const menuWidth = 260
      const menuHeight = 240
      
      if (x + menuWidth > window.innerWidth) {
        x = window.innerWidth - menuWidth - 8
      }
      if (x < 8) {
        x = 8
      }

      setContextMenu({
        message,
        x: Math.round(x),
        y: Math.round(y),
        menuWidth,
        menuHeight
      })
    }
  }

  const handleReply = (message) => {
    setContextMenu(null)
  }

  const handleCopy = (message) => {
    navigator.clipboard.writeText(message.text)
    setContextMenu(null)
  }

  const handlePin = (message) => {
    setContextMenu(null)
  }

  const handleEdit = (message) => {
    setContextMenu(null)
  }

  const confirmDeleteMessage = () => {
    if (messageToDelete) {
      handleDeleteMessage(messageToDelete.id)
    }
  }

  const cancelDeleteMessage = () => {
    setMessageToDelete(null)
  }

  const showDeleteConfirm = (message) => {
    if (canDeleteMessage(message)) {
      setMessageToDelete(message)
    }
    setContextMenu(null)
  }

  const chatInfo = mockChatInfo[currentChatId]

  if (!chatInfo) {
    return (
      <div className="glass rounded-3xl p-8 text-center h-full flex items-center justify-center">
        <div>
          <div className="text-6xl mb-4">❌</div>
          <h3 className="text-xl font-semibold mb-2">Чат не найден</h3>
          <p className="text-muted mb-4">Такого чата не существует</p>
          <Link to="/chat" className="glass rounded-2xl px-4 py-2 inline-block">
            Вернуться к списку чатов
          </Link>
        </div>
      </div>
    )
  }

  const isChatCreator = chatInfo.createdBy === CURRENT_USER_ID

  return (
    <div className="glass rounded-3xl h-full flex flex-col overflow-hidden">
      {/* Шапка чата */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className={`md:hidden glass rounded-2xl p-2 transition-colors flex items-center justify-center ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <ArrowLeft size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
          </button>
          
        <div className="flex-shrink-0">
          {getChatPhoto(currentChatId) ? (
            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 ring-2 ring-white/20">
              <img 
                src={getChatPhoto(currentChatId)} 
                alt={chatInfo.name} 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center ring-2 ring-white/20">
              <span className="text-white font-semibold text-lg">
                {chatInfo.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>
          
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{chatInfo.name}</h3>
            <p className="text-xs text-muted">{chatInfo.teacherName}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="text-xs text-muted">
            {isChatCreator ? 'Создатель' : 'Участник'}
          </div>
          
          <button 
            onClick={onShowSettings}
            className={`glass rounded-2xl p-2 transition-colors flex items-center justify-center ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <Settings size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
          </button>
          
          <button 
            className={`glass rounded-2xl p-2 transition-colors flex items-center justify-center ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <MoreVertical size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
          </button>
        </div>
      </div>

      {/* Область сообщений - ИСПРАВЛЕННАЯ */}
      <div 
        className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-4 relative bg-transparent min-h-0"
      >
        {/* Полупрозрачный оверлей для лучшей читаемости сообщений */}
        {getChatBackground(currentChatId) && (
          <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
        )}
        <AnimatePresence>
          {messages.map((msg) => {
            const canDelete = canDeleteMessage(msg)
            const isOwnMessage = msg.senderId === CURRENT_USER_ID
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'} relative z-10`}
              >
                <div 
                  data-message-id={msg.id}
                  onContextMenu={(e) => handleContextMenu(e, msg)}
                  className={`max-w-[70%] glass rounded-3xl p-3 relative group ${
                    msg.isMe ? 'rounded-br-none bg-gray-700' : 'rounded-bl-none bg-white/90'
                  }`}
                >
                  {!msg.isMe && (
                    <div className="font-semibold text-sm mb-1">
                      {msg.sender}
                    </div>
                  )}
                  <div className="text-sm">{msg.text}</div>
                  
                  {/* Время и галочки */}
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-xs text-muted">{msg.time}</span>
                    {msg.isMe && (
                      <div className="flex items-center">
                        {msg.isRead ? (
                          <CheckCheck size={12} className="text-blue-400" />
                        ) : (
                          <Check size={12} className="text-gray-400" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
        
        {/* Контекстное меню теперь рендерится в портале и фиксируется по оси Y = 0 (в пределах окна) */}
        {contextMenu && createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ 
                opacity: 0, 
                scale: 0.95,
                y: -6
              }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: 0
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.95,
                y: -6
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 25,
                duration: 0.12
              }}
              className="z-[9999] glass rounded-xl p-2 shadow-lg bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm"
              style={{
                position: 'fixed',
                left: `${contextMenu.x}px`,
                top: `${contextMenu.y}px`, // фиксированная Y координата (в нашем коде мы ставим chatRect.top + 8)
                minWidth: `${contextMenu.menuWidth || 220}px`,
                minHeight: `${contextMenu.menuHeight || 200}px`,
                transform: 'none',
                margin: 0,
                padding: '8px',
                zIndex: 99999
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-1">
                <button
                  onClick={() => handleReply(contextMenu.message)}
                  className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                >
                  <Reply size={14} />
                  Ответить
                </button>
                <button
                  onClick={() => handleCopy(contextMenu.message)}
                  className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                >
                  <Copy size={14} />
                  Копировать
                </button>
                <button
                  onClick={() => handlePin(contextMenu.message)}
                  className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                >
                  <Pin size={14} />
                  Закрепить
                </button>
                {canDeleteMessage(contextMenu.message) && (
                  <>
                    <button
                      onClick={() => handleEdit(contextMenu.message)}
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 rounded-lg transition-colors w-full text-left"
                    >
                      <Edit size={14} />
                      Изменить
                    </button>
                    <button
                      onClick={() => showDeleteConfirm(contextMenu.message)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-lg transition-colors w-full text-left"
                    >
                      <Trash2 size={14} />
                      Удалить
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>, document.body
        )}
      </div>

      {/* Форма отправки сообщения */}
      <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Введите сообщение..."
              className="w-full glass rounded-2xl px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-white/20"
            />
            <button type="button" className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <Smile size={16} className="text-muted" />
            </button>
          </div>
          
          <button type="button" className="glass rounded-2xl p-2">
            <Paperclip size={16} />
          </button>
          
          <button 
            type="submit"
            disabled={!message.trim()}
            className="glass rounded-2xl p-2 bg-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={16} />
          </button>
        </div>
      </form>


      {/* Модальное окно подтверждения удаления сообщения */}
      <AnimatePresence>
        {messageToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
            onClick={cancelDeleteMessage}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-3xl p-6 max-w-sm mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-semibold mb-3">Подтверждение удаления</h3>
              <p className="text-sm text-muted mb-4">
                {messageToDelete.senderId === CURRENT_USER_ID 
                  ? "Вы точно хотите удалить свое сообщение?"
                  : `Вы точно хотите удалить сообщение от ${messageToDelete.sender}? (как создатель чата)`
                }
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cancelDeleteMessage}
                  className="flex-1 glass rounded-xl px-4 py-2 text-sm hover:bg-white/10 transition-colors"
                >
                  Отмена
                </button>
                <button
                  onClick={confirmDeleteMessage}
                  className="flex-1 glass rounded-xl px-4 py-2 text-sm bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                >
                  Удалить
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
