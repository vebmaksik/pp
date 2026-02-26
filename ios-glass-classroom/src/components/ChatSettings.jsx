import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UserPlus, Users, Search, User, Plus, Check, MoreVertical, Trash2, Upload, Camera } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function ChatSettings({ isOpen, onClose, chatInfo }) {
  const { isDark } = useTheme()
  const [showAddParticipant, setShowAddParticipant] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [newParticipantName, setNewParticipantName] = useState('')
  const [participantToDelete, setParticipantToDelete] = useState(null)
  const [chatPhoto, setChatPhoto] = useState(null)
  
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

  const handlePhotoUpload = (event) => {
    if (!__isTeacher()) return
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setChatPhoto(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleClose = () => {
    setShowAddParticipant(false)
    setSearchTerm('')
    setNewParticipantName('')
    setParticipantToDelete(null)
    onClose()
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="glass rounded-full p-2">
                    <Users size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">Настройки чата</h2>
                    <p className="text-sm text-muted">{chatInfo?.name}</p>
                    <p className="text-xs text-muted">{chatInfo?.teacherName}</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className={`glass rounded-full p-2 transition-colors flex items-center justify-center ${
                    isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                  }`}
                  style={{
                    border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                  }}
                >
                  <X size={18} className={isDark ? 'text-white' : 'text-gray-900'} />
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Фото чата</h3>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    {chatPhoto ? (
                      <img 
                        src={chatPhoto} 
                        alt="Фото чата" 
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                        <Users size={24} className="text-muted" />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {__isTeacher() && (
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
                        />
                      </label>
                    )}
                    {__isTeacher() && (
                      <button 
                        className={`glass rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors ${
                          isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                        }`}
                        style={{
                          border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                        }}
                        onClick={() => { if (!__isTeacher()) return }}
                      >
                        <Camera size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                        <span className={isDark ? 'text-white' : 'text-gray-900'}>Камера</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Участники ({participants.length})</h3>
                  
                  {!showAddParticipant ? (
                    __isTeacher() && (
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
                    )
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
                        {__isTeacher() && (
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
                        )}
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
                            {__isTeacher() && (
                              <button
                                onClick={() => handleAddParticipant(user)}
                                className="glass rounded-xl px-3 py-1 text-sm flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 transition-colors"
                              >
                                <Plus size={14} />
                                Добавить
                              </button>
                            )}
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
                        {__isTeacher() && (
                          <button
                            onClick={handleAddParticipantByName}
                            disabled={!newParticipantName.trim()}
                            className="glass rounded-xl px-4 py-2 text-sm flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Check size={14} />
                            Добавить
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="font-semibold mb-3">Дополнительные настройки</h3>
                <div className="space-y-2">
                  {__isTeacher() && (
                    <label className="flex items-center gap-3 glass rounded-xl p-3 cursor-pointer hover:bg-white/5 transition-colors">
                      <input type="checkbox" className="rounded bg-white/10 border-white/20" />
                      <span className="text-sm">Разрешить участникам добавлять новых членов</span>
                    </label>
                  )}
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
                  className="fixed inset-0 flex items-center justify-center bg-black/50"
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="glass rounded-3xl p-6 max-w-sm mx-4"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
