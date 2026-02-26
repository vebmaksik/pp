// JoinMeetingModal.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function JoinMeetingModal({ isOpen, onClose, onJoinMeeting }) {
  const { isDark } = useTheme()
  const [meetingCode, setMeetingCode] = useState('')
  const [copied, setCopied] = useState(false)

  const handleJoin = () => {
    if (meetingCode.trim()) {
      onJoinMeeting(meetingCode.trim())
      onClose()
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(meetingCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className={`w-full max-w-md rounded-3xl p-6 ${
            isDark 
              ? 'bg-gray-800/95 border border-gray-700/50' 
              : 'bg-white/95 border border-gray-300/50'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Заголовок */}
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-semibold ${
              isDark ? 'text-white' : 'text-gray-800'
            }`}>
              Присоединиться к встрече
            </h3>
            <button
              onClick={onClose}
              className={`p-2 rounded-2xl transition-colors ${
                isDark 
                  ? 'hover:bg-gray-700/50' 
                  : 'hover:bg-gray-200/50'
              }`}
            >
              <X size={20} className={isDark ? 'text-white' : 'text-gray-800'} />
            </button>
          </div>

          {/* Поле ввода */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${
              isDark ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Код встречи
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={meetingCode}
                onChange={(e) => setMeetingCode(e.target.value)}
                placeholder="Введите код встречи"
                className={`flex-1 px-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                  isDark 
                    ? 'bg-gray-700/80 border-2 border-gray-600/50 text-white placeholder-gray-400' 
                    : 'bg-white/90 border-2 border-gray-300/50 text-gray-800 placeholder-gray-500'
                }`}
                autoFocus
                maxLength={20}
              />
              <button
                onClick={handleCopy}
                disabled={!meetingCode.trim()}
                className={`px-4 py-3 rounded-2xl text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  isDark 
                    ? 'bg-gray-700/80 hover:bg-gray-600/80 text-white' 
                    : 'bg-gray-200/80 hover:bg-gray-300/80 text-gray-800'
                }`}
                title="Копировать код"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <p className={`text-xs mt-2 ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Введите код встречи, который вам предоставил организатор
            </p>
          </div>

          {/* Кнопки */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className={`flex-1 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                isDark 
                  ? 'bg-gray-700/80 hover:bg-gray-600/80 text-white' 
                  : 'bg-gray-200/80 hover:bg-gray-300/80 text-gray-800'
              }`}
            >
              Отмена
            </button>
            <button
              onClick={handleJoin}
              disabled={!meetingCode.trim()}
              className={`flex-1 px-4 py-3 rounded-2xl text-sm font-medium transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                isDark 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
              }`}
            >
              Присоединиться
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

