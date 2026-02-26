// useMeeting.js
import { useState, useCallback } from 'react'

export function useMeeting() {
  const [participants, setParticipants] = useState(['Вы']) // Начинаем только с текущего пользователя
  const [showParticipants, setShowParticipants] = useState(false)

  const addParticipant = useCallback((name) => {
    setParticipants(prev => [...prev, name])
  }, [])

  const removeParticipant = useCallback((name) => {
    if (name !== 'Вы') {
      setParticipants(prev => prev.filter(p => p !== name))
    }
  }, [])

  const resetParticipants = useCallback(() => {
    setParticipants(['Вы']) // Сбрасываем только к текущему пользователю
  }, [])

  return {
    participants,
    showParticipants,
    setShowParticipants,
    addParticipant,
    removeParticipant,
    resetParticipants
  }
}