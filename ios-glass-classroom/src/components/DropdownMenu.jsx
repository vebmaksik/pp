// components/DropdownMenu.jsx
import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MoreVertical, Archive, Trash2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function DropdownMenu({
  onArchive,
  onDelete,
  className = '',
  archiveText = "Добавить в архив",
  archiveIcon = <Archive size={16} />
}) {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark } = useTheme()
  const buttonRef = useRef(null)
  const menuRef = useRef(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const MENU_WIDTH = 192 // w-48 = 48*4

  useEffect(() => {
    if (!isOpen || !buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    // позиция: под кнопкой, выровнено по правому краю меню
    const margin = 8
    let left = rect.right + window.scrollX - MENU_WIDTH
    left = Math.min(Math.max(window.scrollX + margin, left), window.scrollX + window.innerWidth - MENU_WIDTH - margin)
    setPos({ top: rect.bottom + window.scrollY + 6, left })
  }, [isOpen])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!isOpen) return
      if (buttonRef.current && buttonRef.current.contains(event.target)) return
      if (menuRef.current && menuRef.current.contains(event.target)) return
      setIsOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const toggle = (e) => {
    e.stopPropagation()
    e.preventDefault()
    setIsOpen((s) => !s)
  }

  const handleArchive = (e) => {
    e.stopPropagation()
    e.preventDefault()
    onArchive?.()
    setIsOpen(false)
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    e.preventDefault()
    onDelete?.()
    setIsOpen(false)
  }

  return (
    <>
      <div className={`relative ${className}`} ref={buttonRef}>
        <button
          onClick={toggle}
          className={`dropdown-trigger-button w-9 h-9 flex items-center justify-center rounded-full glass shadow transition-colors ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
          }`}
          style={{
            border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
          }}
          aria-label="Действия с курсом"
        >
          <MoreVertical className={`w-4 h-4 ${isDark ? 'text-white' : 'text-gray-900'}`} />
        </button>
      </div>

      {isOpen && createPortal(
        <AnimatePresence>
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.12 }}
            className="absolute z-[9999] w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden"
            style={{
              position: 'absolute',
              top: pos.top,
              left: pos.left,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Кнопка Архив */}
            <button
              onClick={handleArchive}
              className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-900 dark:text-white flex items-center space-x-3"
            >
              {archiveIcon}
              <span>{archiveText}</span>
            </button>

            {/* Кнопка Удалить курс - всегда красная */}
            <button
                onClick={handleDelete}
                className="dropdown-delete-btn w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 text-sm"
                >
                <Trash2 size={16} className="w-4 h-4" />
                <span>Удалить курс</span>
            </button>

            {/* Кнопка Отмена */}
            <div className="border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); setIsOpen(false) }}
                className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-900 dark:text-white"
              >
                Отмена
              </button>
            </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}