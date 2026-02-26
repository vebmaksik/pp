// MeetingRoom.jsx
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMeeting } from '../hooks/useMeeting'
import { useMediaStream } from '../hooks/useMediaStream'
import VideoGrid from './VideoGrid'
import MeetingControls from './MeetingControls'
import ParticipantsPanel from './ParticipantsPanel'
import ShareLinkModal from './ShareLinkModal'
import { ArrowLeft, Users } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function MeetingRoom({ onEndMeeting }) {
  const { isDark } = useTheme()
  const {
    participants,
    showParticipants,
    setShowParticipants,
    addParticipant,
    removeParticipant,
    resetParticipants
  } = useMeeting()

  const { videoRef, isVideoEnabled, isAudioEnabled, toggleVideo, toggleAudio, stopMedia, isInitialized, hasPermission } = useMediaStream()
  const [showShareModal, setShowShareModal] = useState(false)
  const [meetingStarted, setMeetingStarted] = useState(false)

  const handleEndMeeting = () => {
    console.log('Ending meeting...')
    stopMedia()
    resetParticipants()
    onEndMeeting()
  }

  const generateMeetingLink = () => {
    const meetingId = Math.random().toString(36).substring(2, 10)
    return `${window.location.origin}/meet/join/${meetingId}`
  }

  // Автоматически стартуем встречу при инициализации
  useEffect(() => {
    if (isInitialized) {
      setMeetingStarted(true)
    }
  }, [isInitialized])

  if (!isInitialized) {
    return (
      <div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className={`${isDark ? 'text-white' : 'text-gray-700'}`}>Подключение к камере и микрофону...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`h-full flex flex-col rounded-3xl backdrop-blur-lg ${
          isDark 
            ? 'bg-gray-800/50 border border-gray-600/30' 
            : 'bg-white/50 border border-gray-300/50'
        }`}
      >
          {/* Заголовок */}
          <div className={`p-4 border-b flex items-center justify-between ${
            isDark ? 'border-white/10' : 'border-gray-300/30'
          }`}>
            <div className="flex items-center gap-3">
              <button 
                onClick={onEndMeeting}
                className={`glass rounded-3xl p-2 md:hidden transition-colors flex items-center justify-center ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                style={{
                  border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                }}
              >
                <ArrowLeft size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
              </button>
              
              <div className="glass rounded-full p-2">
                <Users size={20} className="text-blue-400" />
              </div>
              
              <div>
                <h2 className="font-semibold">Видеоконференция</h2>
                <p className="text-sm text-muted">Участников: {participants.length}</p>
                {!hasPermission && (
                  <p className="text-xs text-yellow-400 mt-1">
                    Нет доступа к камере/микрофону. Работает в демо-режиме.
                  </p>
                )}
              </div>
            </div>

            {/* Кнопка для добавления тестовых пользователей (только для демо) */}
            {participants.length === 1 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  addParticipant('Иван Петров')
                  addParticipant('Мария Сидорова')
                  addParticipant('Алексей Козлов')
                  addParticipant('Елена Орлова')
                  addParticipant('Дмитрий Николаев')
                }}
                className="glass rounded-3xl px-3 py-2 text-sm hover:bg-white/10 transition-colors"
                title="Добавить тестовых участников"
              >
                + Добавить тестовых участников
              </motion.button>
            )}
          </div>
          
          {/* Область видео */}
          <div className="flex-1 min-h-0">
            <VideoGrid 
              participants={participants}
              localVideoRef={videoRef}
              localParticipantName="Вы"
              hasPermission={hasPermission}
              isVideoEnabled={isVideoEnabled}
            />
          </div>
          
          <MeetingControls
            onEndMeeting={handleEndMeeting}
            onToggleParticipants={() => setShowParticipants(!showParticipants)}
            onShareMeeting={() => setShowShareModal(true)}
            isVideoEnabled={isVideoEnabled}
            isAudioEnabled={isAudioEnabled}
            onToggleVideo={toggleVideo}
            onToggleAudio={toggleAudio}
            showParticipants={showParticipants}
            hasPermission={hasPermission}
          />
      </motion.div>

      <ParticipantsPanel
          isOpen={showParticipants}
          onClose={() => setShowParticipants(false)}
          participants={participants}
          onAddParticipant={addParticipant}
          onRemoveParticipant={removeParticipant}
          isAudioEnabled={isAudioEnabled}
          isVideoEnabled={isVideoEnabled}
        />

        <ShareLinkModal
          isOpen={showShareModal}
          onClose={() => setShowShareModal(false)}
          meetingLink={generateMeetingLink()}
        />
    </div>
  )
}