import React from 'react'
import { motion } from 'framer-motion'
import { Users, Mic, MicOff, Video, VideoOff, PhoneOff, Share } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function MeetingControls({
  onEndMeeting,
  onToggleParticipants,
  onShareMeeting,
  isVideoEnabled,
  isAudioEnabled,
  onToggleVideo,
  onToggleAudio,
  showParticipants,
  hasPermission
}) {
  const { isDark } = useTheme()
  return (
    <div className="flex justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl p-2 flex gap-2 items-center backdrop-blur-lg ${
          isDark 
            ? 'bg-gray-800/50 border border-gray-600/30' 
            : 'bg-white/50 border border-gray-300/50'
        }`}
      >
        {__isTeacher() && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { if (__isTeacher()) onShareMeeting?.() }}
            className="p-3 rounded-3xl hover:bg-white/10 transition-all"
            title="Поделиться ссылкой"
          >
            <Share size={20} className={isDark ? 'text-white' : 'text-gray-800'} />
          </motion.button>
        )}
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleParticipants}
          className={`p-3 rounded-3xl transition-all ${
            showParticipants ? 'bg-blue-500/20' : 'hover:bg-white/10'
          }`}
          title="Участники"
        >
          <Users size={20} className={isDark ? 'text-white' : 'text-gray-800'} />
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleAudio}
          className={`p-3 rounded-3xl transition-all ${
            isAudioEnabled ? 'hover:bg-white/10' : 'bg-red-500/20'
          }`}
          title={isAudioEnabled ? 'Выключить микрофон' : 'Включить микрофон'}
        >
          {isAudioEnabled ? (
            <Mic size={20} className={isDark ? 'text-white' : 'text-gray-800'} />
          ) : (
            <MicOff size={20} className="text-red-300" />
          )}
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onToggleVideo}
          className={`p-3 rounded-3xl transition-all ${
            isVideoEnabled ? 'hover:bg-white/10' : 'bg-red-500/20'
          }`}
          title={isVideoEnabled ? 'Выключить камеру' : 'Включить камеру'}
        >
          {isVideoEnabled ? (
            <Video size={20} className={isDark ? 'text-white' : 'text-gray-800'} />
          ) : (
            <VideoOff size={20} className="text-red-300" />
          )}
        </motion.button>
        
        <div className={`w-px h-6 mx-1 ${isDark ? 'bg-white/20' : 'bg-gray-400/30'}`}></div>
        
        {__isTeacher() && (
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { if (__isTeacher()) onEndMeeting?.() }}
            className="p-3 rounded-3xl bg-red-500/20 hover:bg-red-500/30 transition-all text-red-300"
            title="Завершить сеанс"
          >
            <PhoneOff size={20} />
          </motion.button>
        )}
      </motion.div>
    </div>
  )
}
