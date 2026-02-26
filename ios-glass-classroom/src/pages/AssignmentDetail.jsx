import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText, Link, Upload, Calendar, User, BookOpen, Trash2, Edit, Clock, Star } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import AttachmentModal from '../components/AttachmentModal'
import GradeModal from '../components/GradeModal'
import EditAssignmentModal from '../components/EditAssignmentModal'
import NotificationToast from '../components/NotificationToast'
import { useAttachments } from '../hooks/useAttachments'
import { useGrades } from '../hooks/useGrades'
import { useTheme } from '../context/ThemeContext'
import { useAssignments } from '../hooks/useAssignments'

// --- role helpers ---
const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'
const __isStudent = () => __getRole() === 'STUDENT'
// --- end role helpers ---

export default function AssignmentDetail() {
  const { courseId, assignmentId } = useParams()
  const navigate = useNavigate()

  // Преобразуем id в number
  const parsedAssignmentId = (() => {
    const n = Number(assignmentId)
    return Number.isNaN(n) ? assignmentId : n
  })()

  // Хуки
  const { getAssignment, updateAssignment } = useAssignments()
  const { attachments, addAttachments, removeAttachment } = useAttachments(parsedAssignmentId)
  const { grade, maxGrade: storedMaxGrade, updateGrade, updateMaxGrade } = useGrades(parsedAssignmentId)
  const { isDark } = useTheme()

  const [assignment, setAssignment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAttachmentModalOpen, setIsAttachmentModalOpen] = useState(false)
  const [isGradeModalOpen, setIsGradeModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [notification, setNotification] = useState({
    isVisible: false,
    type: 'success',
    title: '',
    message: '',
    attachments: []
  })

  // Вспомогательные функции
  const clamp100 = useCallback((v) => Math.max(0, Math.min(100, Number(v) || 0)), [])
  const safeNumber = useCallback((val, defaultValue = 0) => {
    const num = Number(val)
    return Number.isNaN(num) ? defaultValue : num
  }, [])

  // Определяем максимальный балл (приоритет у assignment, потом у хранимого)
  const maxGrade = assignment?.maxGrade !== undefined 
    ? Math.max(1, safeNumber(assignment.maxGrade, 5))
    : Math.max(1, storedMaxGrade || 5)

  const currentGrade = (grade !== null && grade !== undefined && !Number.isNaN(Number(grade))) 
    ? Number(grade) 
    : (assignment?.grade !== undefined && !Number.isNaN(Number(assignment.grade)) 
      ? Number(assignment.grade) 
      : null)

  const gradePercent = currentGrade !== null 
    ? clamp100((currentGrade / maxGrade) * 100)
    : null

  const progressValue = assignment ? clamp100(assignment.progress) : 0

  const gradeLabel = useCallback(() => {
    if (gradePercent === null) return null
    if (gradePercent >= 90) return 'Отлично!'
    if (gradePercent >= 70) return 'Хорошо'
    if (gradePercent >= 50) return 'Удовлетворительно'
    if (gradePercent >= 30) return 'Неудовлетворительно'
    return 'Плохо'
  }, [gradePercent])

  // Загрузка задания
  useEffect(() => {
    let mounted = true
    setLoading(true)

    const loadAssignment = async () => {
      try {
        if (!getAssignment) {
          if (mounted) {
            setAssignment(null)
            setLoading(false)
          }
          return
        }

        const result = await Promise.resolve(getAssignment(parsedAssignmentId))
        if (!mounted) return

        setAssignment(result ?? null)
      } catch (err) {
        console.error('Ошибка загрузки задания:', err)
        if (mounted) setAssignment(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadAssignment()

    return () => { mounted = false }
  }, [getAssignment, parsedAssignmentId])

  // Обработчики
  const handleAttach = useCallback((newAttachments) => {
    try {
      addAttachments(newAttachments)
    } catch (err) {
      console.error('Ошибка при добавлении вложений:', err)
    }

    const formatted = []
    ;(newAttachments.files || []).forEach(f => f && formatted.push({ type: 'file', name: f.name }))
    ;(newAttachments.links || []).forEach(l => l && formatted.push({ type: 'link', name: l }))
    ;(newAttachments.driveFiles || []).forEach(f => f && formatted.push({ type: 'drive', name: f.name }))

    setNotification({
      isVisible: true,
      type: 'upload',
      title: 'Файлы прикреплены!',
      message: `Успешно прикреплено ${formatted.length} файлов`,
      attachments: formatted
    })
    setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 5000)
  }, [addAttachments])

  const handleEditAssignment = useCallback(async (updatedAssignment) => {
    try {
      await Promise.resolve(updateAssignment(assignment.id, updatedAssignment))
      
      // Обновляем максимальный балл в хранилище оценок
      if (updatedAssignment.maxGrade !== undefined && 
          updatedAssignment.maxGrade !== assignment.maxGrade) {
        updateMaxGrade(updatedAssignment.maxGrade)
      }

      setAssignment(prev => ({ ...prev, ...updatedAssignment }))
      
      setNotification({
        isVisible: true,
        type: 'success',
        title: 'Задание обновлено!',
        message: 'Изменения сохранены успешно',
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 3000)
    } catch (err) {
      console.error('Ошибка обновления задания:', err)
      setNotification({
        isVisible: true,
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось сохранить изменения',
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 3000)
    }
  }, [assignment, updateAssignment, updateMaxGrade])

  const handleRemoveAttachment = useCallback((id) => {
    try {
      removeAttachment(id)
      setNotification({
        isVisible: true,
        type: 'success',
        title: 'Вложение удалено',
        message: 'Файл успешно удалён',
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 2500)
    } catch (err) {
      console.error('Ошибка удаления вложения:', err)
      setNotification({
        isVisible: true,
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось удалить вложение',
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 2500)
    }
  }, [removeAttachment])

  const handleSaveGrade = useCallback(async (newGrade) => {
    try {
      await Promise.resolve(updateGrade(newGrade, maxGrade))
      setNotification({
        isVisible: true,
        type: 'success',
        title: 'Оценка обновлена',
        message: `Оценка сохранена: ${newGrade}/${maxGrade}`,
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 3000)
    } catch (err) {
      console.error('Ошибка сохранения оценки:', err)
      setNotification({
        isVisible: true,
        type: 'error',
        title: 'Ошибка',
        message: 'Не удалось сохранить оценку',
        attachments: []
      })
      setTimeout(() => setNotification(prev => ({ ...prev, isVisible: false })), 3000)
    }
  }, [updateGrade, maxGrade])

  const getProgressColor = useCallback((p) => {
    const value = clamp100(p)
    if (value >= 100) return 'bg-green-500'
    if (value >= 70) return 'bg-blue-500'
    if (value >= 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }, [clamp100])

  // UI: загрузка / не найдено
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Загрузка...</div>
      </div>
    )
  }

  if (!assignment) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-400">Задание не найдено</div>
      </div>
    )
  }

  return (
    <div className="space-y-6 content-scroll">
      {/* Header */}
      <GlassCard className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/course/${courseId}`)}
            className={`glass rounded-full p-2 transition-colors ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <div className="text-xl font-semibold">{assignment.title}</div>
            <div className="text-muted text-sm">{assignment.course} • {assignment.teacher}</div>
            {assignment.lastModified && (
              <div className="text-xs text-muted mt-1 flex items-center gap-1">
                <Clock size={12} />
                Изменено: {new Date(assignment.lastModified).toLocaleString('ru-RU', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs glass rounded-full px-3 py-1">Прогресс: {progressValue}%</div>

          {currentGrade !== null && (
            <div className="text-xs glass rounded-full px-3 py-1 bg-green-500/20 text-green-400">
              {currentGrade}/{maxGrade}
            </div>
          )}

          <div className={`w-2 h-2 rounded-full ${getProgressColor(progressValue)}`}></div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen size={20} />
              <h3 className="text-lg font-semibold">Описание задания</h3>
            </div>
            <div className="prose prose-invert max-w-none">
              {assignment.description?.split('\n').map((p, i) => (
                <p key={i} className="text-sm text-muted mb-3">{p}</p>
              ))}
            </div>
          </GlassCard>

          {attachments && attachments.length > 0 && (
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <FileText size={20} />
                <h3 className="text-lg font-semibold">Прикрепленные файлы</h3>
              </div>

              <div className="space-y-3">
                {attachments.map((att) => (
                  <div key={att.id} className="glass rounded-xl p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {att.type === 'link' ? <Link size={16} /> : <FileText size={16} />}
                      <div>
                        <div className="text-sm font-medium">{att.name}</div>
                        <div className="text-xs text-muted">{att.type === 'link' ? 'Ссылка' : att.size || ''}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {att.url && (
                        <a
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:underline text-sm"
                        >
                          Открыть
                        </a>
                      )}
                      {__isStudent() && (
                        <button
                          onClick={() => handleRemoveAttachment(att.id)}
                          className="glass rounded-full p-1 hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 size={14} className="text-red-400" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>

        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Информация</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar size={16} className="text-muted" />
                <div>
                  <div className="text-sm font-medium">Срок сдачи</div>
                  <div className="text-xs text-muted">
                    {new Date(assignment.dueDate).toLocaleDateString('ru-RU')}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <User size={16} className="text-muted" />
                <div>
                  <div className="text-sm font-medium">Преподаватель</div>
                  <div className="text-xs text-muted">{assignment.teacher}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <BookOpen size={16} className="text-muted" />
                <div>
                  <div className="text-sm font-medium">Курс</div>
                  <div className="text-xs text-muted">{assignment.course}</div>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Оценка</h3>
              {__isTeacher() && (
                <button
                  onClick={() => navigate(`/course/${courseId}/assignment/${assignmentId}/grades`)}
                  className="glass rounded-lg px-3 py-1.5 text-sm font-medium transition-colors flex items-center gap-2 bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"
                >
                  <Star size={14} /> Оценки
                </button>
              )}
            </div>

            <div className="space-y-3">
              {currentGrade !== null ? (
                <>
                  <div className="flex justify-between text-sm">
                    <span>Получено</span>
                    <span className="font-semibold text-green-400">{currentGrade}/{maxGrade}</span>
                  </div>

                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-green-500 transition-all duration-300"
                      style={{ width: `${gradePercent}%` }}
                    />
                  </div>

                  <div className="text-xs text-muted">{gradeLabel()}</div>
                </>
              ) : (
                <div className="text-center py-4">
                  <div className="text-sm text-muted">Оценка еще не выставлена</div>
                  <div className="text-xs text-muted mt-1">Преподаватель проверит работу</div>
                </div>
              )}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Действия</h3>
            <div className="space-y-3">
              {__isTeacher() && (
                <button
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-full glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <Edit size={16} /> Редактировать задание
                </button>
              )}

              {__isStudent() && (
                <button
                  onClick={() => setIsAttachmentModalOpen(true)}
                  className="w-full glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <Upload size={16} /> Прикрепить работу
                </button>
              )}

              <button
                onClick={() => alert('Функция просмотра в разработке')}
                className="w-full glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <FileText size={16} /> Просмотреть работу
              </button>

              {__isTeacher() && (
                <button
                  onClick={() => setIsGradeModalOpen(true)}
                  className="w-full glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2"
                >
                  <FileText size={16} /> Изменить оценку
                </button>
              )}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Модальные окна */}
      <AttachmentModal
        isOpen={isAttachmentModalOpen}
        onClose={() => setIsAttachmentModalOpen(false)}
        onAttach={handleAttach}
      />

      <GradeModal
        isOpen={isGradeModalOpen}
        onClose={() => setIsGradeModalOpen(false)}
        onSave={handleSaveGrade}
        currentGrade={currentGrade}
        maxGrade={maxGrade}
      />

      <EditAssignmentModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditAssignment}
        assignment={assignment}
      />

      <NotificationToast
        isVisible={notification.isVisible}
        onClose={() => setNotification(prev => ({ ...prev, isVisible: false }))}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        attachments={notification.attachments}
      />
    </div>
  )
}
