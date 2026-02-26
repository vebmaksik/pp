// Meet.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Video, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import MeetingRoom from '../components/MeetingRoom'
import JoinMeetingModal from '../components/JoinMeetingModal'

export default function Meet() {
  const { t } = useLanguage()
  const [meetingState, setMeetingState] = useState('lobby') // 'lobby', 'in-meeting'
  const [showJoinModal, setShowJoinModal] = useState(false)

  const startNewMeeting = () => {
    setMeetingState('in-meeting')
  }

  const endMeeting = () => {
    setMeetingState('lobby')
  }

  const handleJoinMeeting = (meetingCode) => {
    console.log('Joining meeting with code:', meetingCode)
    // Здесь можно добавить логику присоединения к встрече
    setMeetingState('in-meeting')
  }

  if (meetingState === 'in-meeting') {
    return <MeetingRoom onEndMeeting={endMeeting} />
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-gradient-to-br from-blue-50/20 via-purple-50/20 to-pink-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-3xl p-6 border border-gray-200 dark:border-transparent"
      >
        <div className="p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="glass rounded-full p-2">
              <Video className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-2xl font-semibold">{t('video_meet') || 'Видеоконференции'}</h1>
          </div>
          <p className="text-muted mb-6">
            {t('meet_description') || 'Присоединяйтесь к видеовстречам с однокурсниками и преподавателями'}
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowJoinModal(true)}
              className="glass meet-button rounded-3xl p-6 text-left transition-all group"
            >
              <div className="glass rounded-full p-3 w-12 h-12 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-semibold mb-2">{t('join_meet') || 'Присоединиться к встрече'}</h3>
              <p className="text-sm text-muted">Введите код встречи</p>
            </motion.button>
            
            <motion.button 
              onClick={startNewMeeting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass meet-button rounded-3xl p-6 text-left transition-all group"
            >
              <div className="glass rounded-full p-3 w-12 h-12 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Video className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold mb-2">{t('new_meet') || 'Новая встреча'}</h3>
              <p className="text-sm text-muted">Создайте новую видеоконференцию</p>
            </motion.button>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 text-center"
        >
          <div className="text-6xl mb-4">🎥</div>
          <h3 className="text-xl font-semibold mb-2">Функционал в разработке</h3>
          <p className="text-muted">Интерфейс видеоконференций будет реализован в ближайшее время</p>
        </motion.div>
      </motion.div>

      <JoinMeetingModal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        onJoinMeeting={handleJoinMeeting}
      />
    </div>
  )
}