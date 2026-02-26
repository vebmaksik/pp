import { useState, useEffect, useCallback } from 'react'

export const useAttachments = (assignmentId) => {
  const [attachments, setAttachments] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // Загружаем файлы из localStorage при инициализации
  useEffect(() => {
    const loadAttachments = () => {
      try {
        setIsLoading(true)
        const savedAttachments = localStorage.getItem(`attachments_${assignmentId}`)
        if (savedAttachments) {
          const parsed = JSON.parse(savedAttachments)
          setAttachments(Array.isArray(parsed) ? parsed : [])
        } else {
          setAttachments([])
        }
      } catch (error) {
        console.error('Ошибка при загрузке прикрепленных файлов:', error)
        setAttachments([])
      } finally {
        setIsLoading(false)
      }
    }

    if (assignmentId) {
      loadAttachments()
    } else {
      setIsLoading(false)
    }
  }, [assignmentId])

  // Сохраняем файлы в localStorage
  const updateAttachments = useCallback((newAttachments) => {
    setAttachments(newAttachments)
    if (assignmentId) {
      try {
        localStorage.setItem(`attachments_${assignmentId}`, JSON.stringify(newAttachments))
      } catch (error) {
        console.error('Ошибка при сохранении прикрепленных файлов:', error)
      }
    }
  }, [assignmentId])

  // Добавляем новые файлы
  const addAttachments = useCallback((newAttachments) => {
    if (!assignmentId) return;

    const formatted = []

    ;(newAttachments.files || []).forEach((f) => {
      if (f && f.name) {
        formatted.push({ 
          id: crypto.randomUUID(), 
          type: 'file', 
          name: f.name, 
          size: f.size || null 
        })
      }
    })

    ;(newAttachments.links || []).forEach((l) => {
      if (l && l.trim() !== '') {
        formatted.push({ 
          id: crypto.randomUUID(), 
          type: 'link', 
          name: l, 
          url: l 
        })
      }
    })

    ;(newAttachments.driveFiles || []).forEach((f) => {
      if (f && f.name) {
        formatted.push({ 
          id: crypto.randomUUID(), 
          type: 'drive', 
          name: f.name, 
          url: f.url || null 
        })
      }
    })

    if (formatted.length > 0) {
      setAttachments(prev => {
        const updated = [...prev, ...formatted]
        try {
          localStorage.setItem(`attachments_${assignmentId}`, JSON.stringify(updated))
        } catch (error) {
          console.error('Ошибка при сохранении прикрепленных файлов:', error)
        }
        return updated
      })
    }
  }, [assignmentId])

  // Удаляем файл по id
  const removeAttachment = useCallback((id) => {
    if (!assignmentId) return;
    
    setAttachments(prev => {
      const updated = prev.filter((att) => att.id !== id)
      try {
        localStorage.setItem(`attachments_${assignmentId}`, JSON.stringify(updated))
      } catch (error) {
        console.error('Ошибка при сохранении прикрепленных файлов:', error)
      }
      return updated
    })
  }, [assignmentId])

  return {
    attachments,
    isLoading,
    addAttachments,
    removeAttachment,
    updateAttachments,
  }
}