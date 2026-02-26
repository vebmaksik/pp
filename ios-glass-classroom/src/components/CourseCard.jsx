// components/CourseCard.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Archive, RotateCcw } from 'lucide-react'
import DropdownMenu from './DropdownMenu'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null }
  catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'
const __isStudent = () => __getRole() === 'STUDENT'

export default function CourseCard({ 
  courseId,
  title,
  teacher,
  colorClass,
  customColorStyle,
  onClick,       
  onArchive,     
  onDelete,
  onRestore,    
  showArchiveButton,
  status
}) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const { isDark } = useTheme()

  const handleArchive = () => {
    onArchive?.(courseId)
  }

  const handleDeleteClick = () => {
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = () => {
    onDelete?.(courseId)
    setShowDeleteModal(false)
  }

  const handleCancelDelete = () => {
    setShowDeleteModal(false)
  }

  const handleRestore = () => {
    onRestore?.(courseId)
  }

  const handleDeleteFromArchive = () => {
    setShowDeleteModal(true)
  }

  return (
    <>
      <motion.div
        onClick={onClick}
        className="course-card-container rounded-3xl overflow-hidden text-left h-full w-full flex flex-col relative cursor-pointer"
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      >
        {/* Иконки действий в углу */}
        <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
          
          {__isTeacher() && status === 'active' && showArchiveButton && (
            <DropdownMenu onArchive={handleArchive} onDelete={handleDeleteClick} />
          )}

          {__isTeacher() && status === 'archive' && (
            <DropdownMenu
              onArchive={handleRestore}
              onDelete={handleDeleteFromArchive}
              archiveText="Восстановить"
            />
          )}
        </div>

        {/* Хедер с цветом */}
        <div 
          className={`h-36 relative flex-shrink-0 rounded-b-3xl ${colorClass === 'custom-color' ? '' : `bg-gradient-to-r ${colorClass}`}`}
          style={customColorStyle}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/30 rounded-b-3xl" />
        </div>

        {/* Контент - убираем border */}
        <div className={`course-card-content py-2 px-3 -mt-10 mx-3 rounded-2xl relative h-16 flex flex-col justify-center bg-white`}>
          <div className={`font-semibold truncate text-base leading-tight text-gray-900`}>
            {title}
          </div>
          <div className={`text-sm mt-0.5 truncate leading-tight text-gray-700`}>
            {teacher}
          </div>
        </div>
      </motion.div>

      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Удаление курса"
        message={`Вы уверены, что хотите удалить курс "${title}"? Это действие нельзя отменить.`}
        className="text-white"
      />
    </>
  )
}