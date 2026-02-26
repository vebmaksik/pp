// ParticipantsPanel.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, UserPlus, Mic, MicOff, Video, VideoOff, User } from 'lucide-react'
import AddParticipantModal from './AddParticipantModal'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function ParticipantsPanel({
  isOpen,
  onClose,
  participants,
  onAddParticipant,
  onRemoveParticipant,
  isAudioEnabled,
  isVideoEnabled
}) {
  const { isDark } = useTheme()
  const [showAddModal, setShowAddModal] = useState(false)

  const handleAddParticipant = (name) => {
    if (!__isTeacher()) return
    onAddParticipant(name)
    setShowAddModal(false)
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`w-80 h-full flex flex-col fixed right-0 top-0 bottom-0 rounded-l-3xl border-l z-40 ${
              isDark 
                ? 'bg-gray-800/95 border-gray-700/50' 
                : 'glass border-white/10'
            }`}
          >
            <div className={`p-4 border-b flex items-center justify-between ${
              isDark ? 'border-gray-700/50' : 'border-white/10'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`rounded-full p-2 ${isDark ? 'bg-gray-700/50' : 'glass'}`}>
                  <User size={20} className={isDark ? 'text-white' : ''} />
                </div>
                <div>
                  <h3 className={`font-semibold ${isDark ? 'text-white' : ''}`}>Участники</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-muted'}`}>{participants.length} человек</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className={`rounded-3xl p-2 transition-colors hover:scale-105 ${
                  isDark 
                    ? 'bg-gray-700/50 hover:bg-gray-600/50' 
                    : 'glass hover:bg-white/10'
                }`}
              >
                <X size={18} className={isDark ? 'text-white' : 'text-gray-900'} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              <div className="space-y-2">
                {participants.map((participant) => (
                  <div
                    key={participant}
                    className={`flex items-center justify-between rounded-xl p-3 transition-all duration-200 hover:scale-[1.02] ${
                      isDark ? 'bg-gray-700/50 hover:bg-gray-600/50' : 'glass hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-white">
                            {participant === 'Вы' ? 'В' : getInitials(participant)}
                          </span>
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 ${
                          isDark ? 'border-gray-800' : 'border-gray-900'
                        }`}></div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className={`text-sm font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {participant}
                        </div>
                        <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          В сети
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        {participant === 'Вы' ? (
                          <>
                            {isAudioEnabled ? (
                              <Mic size={14} className="text-green-400" />
                            ) : (
                              <MicOff size={14} className="text-red-400" />
                            )}
                            {isVideoEnabled ? (
                              <Video size={14} className="text-green-400" />
                            ) : (
                              <VideoOff size={14} className="text-red-400" />
                            )}
                          </>
                        ) : (
                          <>
                            <Mic size={14} className="text-green-400" />
                            <VideoOff size={14} className="text-red-400" />
                          </>
                        )}
                      </div>
                    </div>
                    {participant !== 'Вы' && __isTeacher() && (
                      <button
                        onClick={() => { if (!__isTeacher()) return; onRemoveParticipant(participant) }}
                        className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 ml-2 hover:bg-red-500/20 ${
                          isDark ? 'hover:bg-red-500/20' : 'hover:bg-red-100'
                        }`}
                        title="Удалить участника"
                      >
                        <X size={14} className="text-red-400 hover:text-red-300 transition-colors" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={`p-4 border-t ${isDark ? 'border-gray-700/50' : 'border-white/10'}`}>
              {__isTeacher() && (
                <button
                  onClick={() => { if (!__isTeacher()) return; setShowAddModal(true) }}
                  className={`w-full flex items-center gap-2 justify-center rounded-xl py-3 px-4 transition-all text-sm font-medium hover:scale-[1.02] ${
                    isDark 
                      ? 'bg-gray-700/50 hover:bg-gray-600/50 text-white' 
                      : 'glass hover:bg-white/10 text-gray-900'
                  }`}
                >
                  <UserPlus size={16} />
                  Добавить участника
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AddParticipantModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddParticipant={handleAddParticipant}
      />
    </>
  )
}
