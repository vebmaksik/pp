// ChatSettingsInline.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, UserPlus, Users, Search, User, Plus, Check, Trash2, Upload, Camera, Settings, Image } from 'lucide-react'
import { useChatPhotos } from '../context/ChatPhotosContext'
import { useChatBackgrounds } from '../context/ChatBackgroundsContext'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function ChatSettingsInline({ chatInfo, onBack }) {
  const { updateChatPhoto, getChatPhoto } = useChatPhotos()
  const { updateChatBackground, getChatBackground, removeChatBackground } = useChatBackgrounds()
  const { isDark } = useTheme()
  const [showAddParticipant, setShowAddParticipant] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newParticipantName, setNewParticipantName] = useState('')
  const [participantToDelete, setParticipantToDelete] = useState(null)
  const [chatPhoto, setChatPhoto] = useState(getChatPhoto(chatInfo?.id) || null)
  const [chatBackground, setChatBackground] = useState(getChatBackground(chatInfo?.id) || null)
  
  console.log('🔧 ChatSettingsInline получил chatInfo:', chatInfo)
  console.log('🆔 ID чата:', chatInfo?.id)
  console.log('📸 Текущее фото из контекста:', getChatPhoto(chatInfo?.id))
  
  React.useEffect(() => {
    const photo = getChatPhoto(chatInfo?.id)
    if (photo) {
      setChatPhoto(photo)
    }
  }, [getChatPhoto, chatInfo?.id])
  
  const [participants, setParticipants] = useState([
    { id: 1, name: 'Иванов Иван', role: 'Студент', avatar: '' },
    { id: 2, name: 'Петрова Мария', role: 'Студент', avatar: '' },
    { id: 3, name: 'Сидоров Алексей', role: 'Преподаватель', avatar: '' },
  ])

  const [availableUsers] = useState([
    { id: 4, name: 'Козлова Анна', role: 'Студент' },
    { id: 5, name: 'Николаев Дмитрий', role: 'Студент' },
    { id: 6, name: 'Орлова Елена', role: 'Преподаватель' },
  ])

  const filteredUsers = availableUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !participants.some(p => p.id === user.id)
  )

  const handleAddParticipant = (user) => {
    if (!__isTeacher()) return
    setParticipants(prev => [...prev, user])
    setShowAddParticipant(false)
    setSearchTerm('')
    setNewParticipantName('')
  }

  const handleAddParticipantByName = () => {
    if (!__isTeacher()) return
    if (!newParticipantName.trim()) return
    
    const newParticipant = {
      id: Date.now(),
      name: newParticipantName.trim(),
      role: 'Студент',
      avatar: ''
    }
    
    setParticipants(prev => [...prev, newParticipant])
    setShowAddParticipant(false)
    setSearchTerm('')
    setNewParticipantName('')
  }

  const handleRemoveParticipant = (userId) => {
    if (!__isTeacher()) return
    const participant = participants.find(p => p.id === userId)
    setParticipantToDelete({ id: userId, name: participant.name })
  }

  const confirmDeleteParticipant = () => {
    if (!__isTeacher()) return
    if (participantToDelete) {
      setParticipants(prev => prev.filter(p => p.id !== participantToDelete.id))
      setParticipantToDelete(null)
    }
  }

  const cancelDeleteParticipant = () => {
    setParticipantToDelete(null)
  }

  const handleRemovePhoto = () => {
    if (!__isTeacher()) return
    setChatPhoto(null)
    updateChatPhoto(chatInfo.id, null)
  }

  const handlePhotoUpload = (event) => {
    if (!__isTeacher()) return
    console.log('🎯 Событие загрузки файла сработало!', event)
    const file = event.target.files[0]
    console.log('📁 Выбранный файл:', file)
    if (file) {
      console.log('📁 Выбран файл:', file.name, file.size, 'bytes')
      const reader = new FileReader()
      reader.onload = (e) => {
        const photoUrl = e.target.result
        console.log('✅ Файл прочитан, длина base64:', photoUrl.length)
        console.log('💾 Сохраняем фото для чата:', chatInfo.id)
        setChatPhoto(photoUrl)
        updateChatPhoto(chatInfo.id, photoUrl)
        console.log('🎉 Фото сохранено!')
      }
      reader.readAsDataURL(file)
    } else {
      console.log('❌ Файл не выбран')
    }
  }

  const handleBackgroundUpload = (event) => {
    if (!__isTeacher()) return
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const backgroundUrl = e.target.result
        setChatBackground(backgroundUrl)
        updateChatBackground(chatInfo.id, backgroundUrl)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveBackground = () => {
    if (!__isTeacher()) return
    setChatBackground(null)
    removeChatBackground(chatInfo.id)
  }

  const startAddParticipant = () => {
    if (!__isTeacher()) return
    setShowAddParticipant(true)
    setSearchTerm('')
    setNewParticipantName('')
  }

  const cancelAddParticipant = () => {
    setShowAddParticipant(false)
    setSearchTerm('')
    setNewParticipantName('')
  }

  if (!__isTeacher()) return null

  return (
    <div className="glass rounded-3xl h-full flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className={`glass rounded-2xl p-2 transition-colors flex items-center justify-center ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <ArrowLeft size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
          </button>
          
          <div className="flex items-center gap-3">
            <div 
              className={`glass rounded-full p-2 transition-colors flex items-center justify-center ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
              }`}
              style={{
                border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
              }}
            >
              <Settings size={20} className={isDark ? 'text-white' : 'text-gray-900'} />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Настройки чата</h2>
              <p className="text-sm text-muted">{chatInfo?.name}</p>
              <p className="text-xs text-muted">{chatInfo?.teacherName}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="space-y-3">
          <h3 className="font-semibold">Фото чата</h3>
          <div className="flex items-center gap-4">
        <div className="relative">
          {chatPhoto ? (
            <div className="w-16 h-16 rounded-full overflow-hidden bg-white/10 ring-2 ring-white/20">
              <img 
                src={chatPhoto} 
                alt="Фото чата" 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center ring-2 ring-white/20">
              <span className="text-white font-semibold text-xl">
                {chatInfo?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
          )}
        </div>
                  <div className="flex gap-2">
                    <label 
                      className={`glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                        isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                      }`}
                      style={{
                        border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                      }}
                    >
                      <Upload size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                      <span className={isDark ? 'text-white' : 'text-gray-900'}>Загрузить</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-upload"
                      />
                    </label>
                    <button 
                      type="button"
                      onClick={() => document.getElementById('photo-upload').click()}
                      className={`glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors ${
                        isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                      }`}
                      style={{
                        border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                      }}
                    >
                      <Camera size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                      <span className={isDark ? 'text-white' : 'text-gray-900'}>Камера</span>
                    </button>
                    {chatPhoto && (
                      <button 
                        onClick={handleRemovePhoto}
                        className="glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 hover:bg-red-500/20 transition-colors text-red-400"
                      >
                        <Trash2 size={16} />
                        Удалить
                      </button>
                    )}
                  </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Фон чата</h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              {chatBackground ? (
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-white/10 ring-2 ring-white/20">
                  <img 
                    src={chatBackground} 
                    alt="Фон чата" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center ring-2 ring-white/20">
                  <Image size={24} className="text-muted" />
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <label 
                className={`glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                style={{
                  border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                }}
              >
                <Upload size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                <span className={isDark ? 'text-white' : 'text-gray-900'}>Загрузить фон</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundUpload}
                  className="hidden"
                  id="background-upload"
                />
              </label>
              {chatBackground && (
                <button 
                  onClick={handleRemoveBackground}
                  className="glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 hover:bg-red-500/20 transition-colors text-red-400"
                >
                  <Trash2 size={16} />
                  Удалить фон
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Участники ({participants.length})</h3>
            
            {!showAddParticipant ? (
              <button
                onClick={startAddParticipant}
                className={`glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                style={{
                  border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                }}
              >
                <UserPlus size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                <span className={isDark ? 'text-white' : 'text-gray-900'}>Добавить участника</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Поиск участников..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="glass rounded-xl pl-10 pr-4 py-2 text-sm w-48 focus:outline-none focus:ring-1 focus:ring-white/20"
                  />
                </div>
                <button
                  onClick={cancelAddParticipant}
                  className="glass rounded-xl px-3 py-2 text-sm hover:bg-white/10 transition-colors"
                >
                  Отмена
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            <AnimatePresence mode="popLayout">
              {participants.map((participant) => (
                <motion.div
                  key={participant.id}
                  initial={{ opacity: 0, scale: 0.8, y: -20, height: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    y: 0, 
                    height: "auto",
                    transition: {
                      duration: 0.3,
                      type: "spring",
                      stiffness: 400,
                      damping: 25
                    }
                  }}
                  exit={{ 
                    opacity: 0, 
                    scale: 0.8, 
                    y: -20, 
                    height: 0,
                    transition: {
                      duration: 0.25,
                      type: "spring",
                      stiffness: 500,
                      damping: 30
                    }
                  }}
                  layout
                  className="overflow-hidden"
                >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <User size={16} />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{participant.name}</div>
                      <div className="text-xs text-muted">{participant.role}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveParticipant(participant.id)}
                    className={`glass rounded-full p-1 transition-all duration-200 group flex items-center justify-center ${
                      isDark ? 'hover:bg-red-500/20' : 'hover:bg-red-100'
                    }`}
                    style={{
                      border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                    }}
                    title="Удалить участника"
                  >
                    <Trash2 size={14} className="text-red-400 group-hover:text-red-300 transition-colors" />
                  </button>
                </div>
              </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {showAddParticipant && searchTerm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <div className="text-sm font-medium text-muted">Найденные пользователи:</div>
                
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between glass rounded-xl p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                          <User size={16} />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{user.name}</div>
                          <div className="text-xs text-muted">{user.role}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAddParticipant(user)}
                        className="glass rounded-xl px-3 py-1 text-sm flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 transition-colors"
                      >
                        <Plus size={14} />
                        Добавить
                      </button>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center text-sm text-muted py-2">
                    Пользователи не найдены
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showAddParticipant && !searchTerm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3"
              >
                <div className="text-sm font-medium text-muted">Добавить нового участника:</div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Введите ФИО нового участника..."
                    value={newParticipantName}
                    onChange={(e) => setNewParticipantName(e.target.value)}
                    className="flex-1 glass rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-white/20"
                  />
                  <button
                    onClick={handleAddParticipantByName}
                    disabled={!newParticipantName.trim()}
                    className="glass rounded-xl px-4 py-2 text-sm flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Check size={14} />
                    Добавить
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-4 border-t border-white/10">
          <h3 className="font-semibold mb-3">Дополнительные настройки</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-3 glass rounded-xl p-3 cursor-pointer hover:bg-white/5 transition-colors">
              <input type="checkbox" className="rounded bg-white/10 border-white/20" />
              <span className="text-sm">Разрешить участникам добавлять новых членов</span>
            </label>
            <label className="flex items-center gap-3 glass rounded-xl p-3 cursor-pointer hover:bg-white/5 transition-colors">
              <input type="checkbox" className="rounded bg-white/10 border-white/20" defaultChecked />
              <span className="text-sm">Уведомления о новых сообщениях</span>
            </label>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {participantToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
            onClick={cancelDeleteParticipant}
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
                Вы точно хотите удалить {participantToDelete.name}?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cancelDeleteParticipant}
                  className="flex-1 glass rounded-xl px-4 py-2 text-sm hover:bg-white/10 transition-colors"
                >
                  Отмена
                </button>
                <button
                  onClick={confirmDeleteParticipant}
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
