import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function ShareLinkModal({ isOpen, onClose, meetingLink }) {
  const [copied, setCopied] = useState(false)
  const { isDark } = useTheme()

  if (!__isTeacher()) return null

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(meetingLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
      const textArea = document.createElement('textarea')
      textArea.value = meetingLink
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 w-96 max-w-full mx-4 max-h-[80vh] overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Поделиться ссылкой</h3>
              <button 
                onClick={onClose}
                className={`p-1 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded transition-colors`}
              >
                <X className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-600'}`} />
              </button>
            </div>
            
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Отправьте эту ссылку участникам, чтобы они могли присоединиться к встрече
            </p>
            
            <div className="flex flex-col gap-3 mb-4">
              <input
                type="text"
                value={meetingLink}
                readOnly
                className={`w-full rounded-lg px-3 py-2 text-sm ${
                  isDark 
                    ? 'bg-gray-700 border border-gray-600 text-white' 
                    : 'bg-gray-50 border border-gray-300 text-gray-900'
                }`}
              />
              <button
                onClick={copyToClipboard}
                className={`w-full px-4 py-3 rounded-lg transition-all flex items-center justify-center gap-2 text-white ${
                  copied ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Скопировано!' : 'Копировать ссылку'}
              </button>
            </div>
            
            <button
              onClick={onClose}
              className={`w-full py-3 rounded-lg transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
              }`}
            >
              Закрыть
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
