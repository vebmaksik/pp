// ChatList.jsx
import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, MessageCircle, Users, BookOpen } from 'lucide-react'
import { useChatPhotos } from '../context/ChatPhotosContext'
import { useTheme } from '../context/ThemeContext'

// Mock данные чатов
const mockChats = [
  {
    id: '1',
    name: 'Математика',
    teacherName: 'Петров А.А.',
    lastMessage: 'Завтра контрольная работа',
    unread: 3,
    time: '10:30',
    type: 'group',
    course: 'Математика'
  },
  {
    id: '2',
    name: 'Физика',
    teacherName: 'Иванов И.И.',
    lastMessage: 'Пришлите ваше домашнее задание',
    unread: 0,
    time: '09:15',
    type: 'private',
    course: 'Физика'
  },
  {
    id: '3',
    name: 'Программирование',
    teacherName: 'Сидоров С.С.',
    lastMessage: 'Кто разобрался с последней задачей?',
    unread: 12,
    time: 'Вчера',
    type: 'group',
    course: 'Программирование'
  }
]

export default function ChatList() {
  const { getChatPhoto } = useChatPhotos()
  const { isDark } = useTheme()
  const [searchTerm, setSearchTerm] = useState('')
  const [isMobile, setIsMobile] = useState(false)
  const { chatId } = useParams()

  // Определяем мобильное устройство
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const filteredChats = mockChats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.teacherName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getChatIcon = (type) => {
    switch (type) {
      case 'group': return <Users size={18} className="text-blue-400" />
      case 'private': return <MessageCircle size={18} className="text-green-400" />
      default: return <BookOpen size={18} className="text-purple-400" />
    }
  }

  // На мобильных не показываем список если выбран чат
  if (isMobile && chatId) {
    return null
  }

  return (
    <div className="glass rounded-3xl h-full flex flex-col overflow-hidden w-80">
      {/* Заголовок */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold">Чаты</h2>
        </div>
        
        {/* Поиск */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
          <input
            type="text"
            placeholder="Поиск чатов..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full glass rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
          />
        </div>
      </div>

      {/* Список чатов */}
      <div className="flex-1 overflow-y-auto space-y-2 p-4 bg-transparent">
        {filteredChats.length > 0 ? (
          filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
            >
              <Link
                to={`/chat/${chat.id}`}
                className={`block p-3 transition-all duration-150 ease-out rounded-lg backdrop-blur-sm ${
                  chatId === chat.id 
                    ? 'bg-white/10 ring-1 ring-white/20' 
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 relative">
                    {(() => {
                      const photo = getChatPhoto(chat.id)
                      console.log('📋 ChatList: чат', chat.id, 'фото:', photo ? 'есть' : 'нет')
                      return photo ? (
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 ring-2 ring-white/20">
                          <img 
                            src={photo} 
                            alt={chat.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center ring-2 ring-white/20">
                          <span className="text-white font-semibold text-lg">
                            {chat.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )
                    })()}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-sm truncate">{chat.name}</h3>
                      <span className="text-xs text-muted flex-shrink-0 ml-2">{chat.time}</span>
                    </div>
                    
                    <p className="text-xs text-muted truncate mb-1">{chat.teacherName}</p>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted truncate flex-1">{chat.lastMessage}</p>
                      {chat.unread > 0 && (
                        <span className={`${isDark ? 'bg-purple-400' : 'bg-pink-400'} text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 ml-2 shadow-lg`}>
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-8 bg-transparent">
            <div className="text-4xl mb-2">🔍</div>
            <p className="text-muted text-sm">Чаты не найдены</p>
          </div>
        )}
      </div>
    </div>
  )
}