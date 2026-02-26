// AddParticipantModal.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function AddParticipantModal({ isOpen, onClose, onAddParticipant }) {
  const { isDark } = useTheme()
  const [searchName, setSearchName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchName.trim()) {
      onAddParticipant(searchName.trim())
      setSearchName('')
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    // Правильный подсчет символов для кириллицы и других Unicode символов
    const charCount = Array.from(value).length
    if (charCount <= 100) {
      setSearchName(value)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`${isDark ? 'bg-gray-800/95 border-gray-700/50' : 'bg-white/95 border-gray-300/50'} backdrop-blur-lg rounded-3xl p-6 w-96 border-2 shadow-2xl`}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className={`font-semibold text-xl flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                <User className="w-5 h-5 text-blue-400" />
                Добавить участника
              </h3>
              <button 
                onClick={onClose}
                className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-200/50'}`}
              >
                <X className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-800'}`} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className={`block text-sm font-medium mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  ФИО участника
                  <span className={`text-xs ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    ({Array.from(searchName).length}/100)
                  </span>
                </label>
                <input
                  type="text"
                  value={searchName}
                  onChange={handleInputChange}
                  placeholder="Введите ФИО"
                  className={`w-full rounded-3xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                    isDark 
                      ? 'bg-gray-700/80 border-2 border-gray-600/50 text-white placeholder-gray-400' 
                      : 'bg-white/90 border-2 border-gray-300/50 text-gray-800 placeholder-gray-500'
                  }`}
                  autoFocus
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className={`flex-1 px-4 py-3 rounded-3xl text-sm transition-all border-2 border-transparent ${
                    isDark 
                      ? 'bg-gray-700/80 hover:bg-gray-600/80 hover:border-gray-500/50 text-white' 
                      : 'bg-gray-200/80 hover:bg-gray-300/80 hover:border-gray-400/50 text-gray-800'
                  }`}
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className={`flex-1 px-4 py-3 rounded-3xl text-sm font-medium transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                    isDark 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white' 
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
                  }`}
                  disabled={!searchName.trim()}
                >
                  Добавить
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}