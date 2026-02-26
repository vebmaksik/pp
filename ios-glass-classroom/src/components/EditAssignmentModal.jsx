import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, FileText, Clock, User, Edit } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'

export default function EditAssignmentModal({ isOpen, onClose, onSave, assignment }) {
  const { isDark } = useTheme()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    assignedBy: '',
    maxGrade: 5
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (assignment && isOpen) {
      setFormData({
        title: assignment.title || '',
        description: assignment.description || '',
        dueDate: assignment.dueDate ? new Date(assignment.dueDate).toISOString().split('T')[0] : '',
        assignedBy: assignment.assignedBy || '',
        maxGrade: assignment.maxGrade || 5
      })
      setErrors({})
    }
  }, [assignment, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!__isTeacher()) return

    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Название обязательно'
    if (!formData.assignedBy.trim()) newErrors.assignedBy = 'Преподаватель обязателен'
    if (!formData.dueDate.trim()) newErrors.dueDate = 'Дата сдачи обязательна'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const updatedAssignment = {
      ...assignment,
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate,
      assignedBy: formData.assignedBy.trim(),
      maxGrade: parseInt(formData.maxGrade, 10),
      lastModified: new Date().toISOString()
    }

    onSave && onSave(updatedAssignment)
    handleClose()
  }

  const handleClose = () => {
    setFormData({ title: '', description: '', dueDate: '', assignedBy: '', maxGrade: 5 })
    setErrors({})
    onClose && onClose()
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  if (!assignment || !isOpen || !__isTeacher()) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 w-full max-w-lg relative shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Edit className="w-5 h-5" />
                Редактировать задание
              </h2>
              <button
                onClick={handleClose}
                className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                }`}
                style={{
                  border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                }}
              >
                <X className="w-5 h-5 text-gray-900 dark:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Название */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <FileText size={16} />
                  Название *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="Введите название задания..."
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {errors.title && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.title}</p>}
              </div>

              {/* Преподаватель */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <User size={16} />
                  Преподаватель *
                </label>
                <input
                  type="text"
                  value={formData.assignedBy}
                  onChange={(e) => handleChange('assignedBy', e.target.value)}
                  placeholder="Иванов И.И."
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {errors.assignedBy && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.assignedBy}</p>}
              </div>

              {/* Дата сдачи */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar size={16} />
                  Дата сдачи *
                </label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleChange('dueDate', e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
                {errors.dueDate && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.dueDate}</p>}
              </div>

              {/* Максимальная оценка */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <FileText size={16} />
                  Максимальная оценка
                </label>
                <select
                  value={formData.maxGrade}
                  onChange={(e) => handleChange('maxGrade', e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl 
                             text-gray-900 dark:text-white 
                             focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                >
                  <option value={3}>3 балла</option>
                  <option value={4}>4 балла</option>
                  <option value={5}>5 баллов</option>
                  <option value={10}>10 баллов</option>
                  <option value={100}>100 баллов</option>
                </select>
              </div>

              {/* Описание */}
              <div>
                <label className="flex items-center gap-2 text см font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Clock size={16} />
                  Описание
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Опишите задание подробно..."
                  rows={2}
                  className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl resize-none 
                            text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 
                            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                />
              </div>

              {/* Кнопки */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl 
                             text-gray-900 dark:text-white font-medium 
                             hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl 
                             text-white font-medium hover:from-blue-600 hover:to-purple-700 
                             transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Edit size={16} />
                  Сохранить изменения
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
