import { useState, useEffect, useCallback } from 'react'

export const useGrades = (assignmentId) => {
  const [gradeData, setGradeData] = useState({
    grade: null,
    maxGrade: 5,
    isLoading: true
  })

  // Загружаем данные оценок из localStorage
  useEffect(() => {
    const loadGradeData = () => {
      try {
        if (!assignmentId) {
          setGradeData({ grade: null, maxGrade: 5, isLoading: false })
          return;
        }

        const savedGradeData = localStorage.getItem(`gradeData_${assignmentId}`)
        
        if (savedGradeData) {
          const parsedData = JSON.parse(savedGradeData)
          setGradeData({
            grade: parsedData.grade !== null && parsedData.grade !== undefined ? 
                  Number(parsedData.grade) : null,
            maxGrade: parsedData.maxGrade > 0 ? 
                     Math.max(1, Number(parsedData.maxGrade)) : 5,
            isLoading: false
          })
        } else {
          // Совместимость со старым форматом хранения
          const savedGrade = localStorage.getItem(`grade_${assignmentId}`)
          if (savedGrade) {
            try {
              const oldGrade = JSON.parse(savedGrade)
              setGradeData({
                grade: oldGrade,
                maxGrade: 5,
                isLoading: false
              })
              // Миграция в новый формат
              localStorage.setItem(`gradeData_${assignmentId}`, JSON.stringify({
                grade: oldGrade,
                maxGrade: 5
              }))
              // Удаляем старый формат
              localStorage.removeItem(`grade_${assignmentId}`)
            } catch (error) {
              console.error('Ошибка при загрузке старой оценки:', error)
              setGradeData({ grade: null, maxGrade: 5, isLoading: false })
            }
          } else {
            setGradeData({ grade: null, maxGrade: 5, isLoading: false })
          }
        }
      } catch (error) {
        console.error('Ошибка при загрузке данных оценок:', error)
        setGradeData({ grade: null, maxGrade: 5, isLoading: false })
      }
    }

    loadGradeData()
  }, [assignmentId])

  // Сохраняем данные оценок в localStorage
  const saveGradeData = useCallback((newData) => {
    if (!assignmentId) return;
    
    setGradeData({ ...newData, isLoading: false })
    try {
      localStorage.setItem(`gradeData_${assignmentId}`, JSON.stringify(newData))
    } catch (error) {
      console.error('Ошибка при сохранении данных оценок:', error)
    }
  }, [assignmentId])

  // Обновляем оценку (новая функциональность)
  const updateGrade = useCallback((newGrade, newMaxGrade = gradeData.maxGrade) => {
    const validatedMaxGrade = Math.max(1, Number(newMaxGrade) || 5)
    const validatedGrade = newGrade !== null && newGrade !== undefined 
      ? Math.max(0, Math.min(Number(newGrade), validatedMaxGrade))
      : null

    saveGradeData({
      grade: validatedGrade,
      maxGrade: validatedMaxGrade
    })
  }, [gradeData.maxGrade, saveGradeData])

  // Обновляем только максимальный балл
  const updateMaxGrade = useCallback((newMaxGrade) => {
    const validatedMaxGrade = Math.max(1, Number(newMaxGrade) || 5)
    let validatedGrade = gradeData.grade

    // Корректируем оценку, если она превышает новый максимальный балл
    if (validatedGrade !== null && validatedGrade > validatedMaxGrade) {
      validatedGrade = validatedMaxGrade
    }

    saveGradeData({
      grade: validatedGrade,
      maxGrade: validatedMaxGrade
    })
  }, [gradeData.grade, saveGradeData])

  // Сбрасываем оценку
  const resetGrade = useCallback(() => {
    saveGradeData({
      grade: null,
      maxGrade: gradeData.maxGrade
    })
  }, [gradeData.maxGrade, saveGradeData])

  // Простая функция обновления оценки для обратной совместимости
  const simpleUpdateGrade = useCallback((newGrade) => {
    const validatedGrade = newGrade !== null && newGrade !== undefined 
      ? Math.max(0, Math.min(Number(newGrade), gradeData.maxGrade))
      : null

    saveGradeData({
      grade: validatedGrade,
      maxGrade: gradeData.maxGrade
    })
  }, [gradeData.maxGrade, saveGradeData])

  return {
    grade: gradeData.grade,
    maxGrade: gradeData.maxGrade,
    isLoading: gradeData.isLoading,
    updateGrade, // новая функция с расширенными возможностями
    updateMaxGrade,
    resetGrade,
    // Для обратной совместимости с кодом, который ожидает только updateGrade
    updateGradeSimple: simpleUpdateGrade
  }
}