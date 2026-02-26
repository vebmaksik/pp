import { createContext, useContext, useState, useEffect } from "react"

const BackgroundContext = createContext()

export function BackgroundProvider({ children }) {
  const [blobs, setBlobs] = useState([])

  // ✅ Загружаем при старте из localStorage
  useEffect(() => {
    const saved = localStorage.getItem("user_background_blobs")
    if (saved) {
      try {
        const parsedBlobs = JSON.parse(saved)
        // Миграция: добавляем тип 'circle' для старых элементов без типа
        const migratedBlobs = parsedBlobs.map(blob => ({
          ...blob,
          type: blob.type || 'circle' // по умолчанию круг для старых элементов
        }))
        setBlobs(migratedBlobs)
      } catch {
        setBlobs([])
      }
    }
  }, [])

  // ✅ Сохраняем в localStorage при каждом изменении
  useEffect(() => {
    console.log('Saving blobs to localStorage:', blobs)
    localStorage.setItem("user_background_blobs", JSON.stringify(blobs))
  }, [blobs])

  return (
    <BackgroundContext.Provider value={{ blobs, setBlobs }}>
      {children}
    </BackgroundContext.Provider>
  )
}

export function useBackgrounds() {
  return useContext(BackgroundContext)
}
