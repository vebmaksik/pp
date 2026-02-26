import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useBackgrounds } from '../context/BackgroundContext'
import GlassCard from './GlassCard'
import { 
  X, 
  Circle, 
  Square, 
  Plus, 
  Trash2, 
  RotateCcw,
  Minimize2,
  Maximize2,
  Palette,
  Eye
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

// Компактный компонент меню
function CompactBlobMenu({ blob, onUpdate, onDelete, position, onClose, previewRef }) {
  const menuRef = useRef(null)
  const [adjustedPosition, setAdjustedPosition] = useState({ x: 0, y: 0 })

  React.useEffect(() => {
    // Проверяем что все рефы доступны
    if (!previewRef?.current || !menuRef.current) {
      console.log('Refs not ready')
      return
    }

    const previewRect = previewRef.current.getBoundingClientRect()
    const menuWidth = 256
    const menuHeight = 300

    // Позиция относительно области предпросмотра
    const previewX = position.x - previewRect.left
    const previewY = position.y - previewRect.top

    // Корректируем позицию чтобы меню не выходило за границы preview
    let newX = previewX
    let newY = previewY

    // Если меню выходит за правую границу - показываем слева от курсора
    if (previewX + menuWidth > previewRect.width) {
      newX = previewX - menuWidth - 10
    }

    // Если меню выходит за нижнюю границу - показываем выше курсора
    if (previewY + menuHeight > previewRect.height) {
      newY = previewY - menuHeight - 10
    }

    // Обеспечиваем минимальные отступы от краев
    newX = Math.max(10, Math.min(newX, previewRect.width - menuWidth - 10))
    newY = Math.max(10, Math.min(newY, previewRect.height - menuHeight - 10))

    setAdjustedPosition({ x: newX, y: newY })
  }, [position, previewRef])

  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  // Если previewRef не передан, используем упрощенное позиционирование
  if (!previewRef) {
    return (
      <motion.div
        ref={menuRef}
        className="fixed glass rounded-xl shadow-xl border border-white/20 p-3 w-64 z-50 backdrop-blur-sm bg-black/80"
        style={{
          left: Math.min(position.x, window.innerWidth - 280),
          top: Math.min(position.y, window.innerHeight - 300)
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Настройки элемента</span>
          <button 
            onClick={onClose}
            className="glass rounded-full p-1 hover:bg-white/10 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Palette size={14} className="text-blue-400" />
              <span className="text-xs font-medium">Цвет</span>
            </div>
            <input 
              type="color" 
              value={blob.color} 
              onChange={e => onUpdate('color', e.target.value)}
              className="w-full h-8 rounded-xl glass cursor-pointer border border-white/20"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Square size={14} className="text-green-400" />
                <span className="text-xs font-medium">Размер</span>
              </div>
              <span className="text-xs text-muted">{blob.size}px</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={blob.size} 
              onChange={e => onUpdate('size', +e.target.value)}
              className="w-full glass rounded-lg"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Eye size={14} className="text-purple-400" />
                <span className="text-xs font-medium">Прозрачность</span>
              </div>
              <span className="text-xs text-muted">{Math.round(blob.opacity * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05" 
              value={blob.opacity} 
              onChange={e => onUpdate('opacity', +e.target.value)}
              className="w-full glass rounded-lg"
            />
          </div>

          <button 
            onClick={onDelete}
            className="w-full glass rounded-xl p-2 hover:bg-red-500/20 transition-colors flex items-center gap-2 justify-center text-red-400 text-sm border border-red-400/20"
          >
            <Trash2 size={14} />
            Удалить элемент
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      ref={menuRef}
      className="absolute glass rounded-2xl shadow-xl border border-white/20 p-3 w-64 z-50 backdrop-blur-sm bg-black/80"
      style={{
        left: adjustedPosition.x,
        top: adjustedPosition.y
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium">Настройки элемента</span>
        <button 
          onClick={onClose}
          className="glass rounded-full p-1 hover:bg-white/10 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Palette size={14} className="text-blue-400" />
            <span className="text-xs font-medium">Цвет</span>
          </div>
          <input 
            type="color" 
            value={blob.color} 
            onChange={e => onUpdate('color', e.target.value)}
            className="w-full h-8 rounded-xl glass cursor-pointer border border-white/20"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Square size={14} className="text-green-400" />
              <span className="text-xs font-medium">Размер</span>
            </div>
            <span className="text-xs text-muted">{blob.size}px</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="100" 
            value={blob.size} 
            onChange={e => onUpdate('size', +e.target.value)}
            className="w-full glass rounded-lg"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Eye size={14} className="text-purple-400" />
              <span className="text-xs font-medium">Прозрачность</span>
            </div>
            <span className="text-xs text-muted">{Math.round(blob.opacity * 100)}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05" 
            value={blob.opacity} 
            onChange={e => onUpdate('opacity', +e.target.value)}
            className="w-full glass rounded-lg"
          />
        </div>

        <button 
          onClick={onDelete}
          className="w-full glass rounded-xl p-2 hover:bg-red-500/20 transition-colors flex items-center gap-2 justify-center text-red-400 text-sm border border-red-400/20"
        >
          <Trash2 size={14} />
          Удалить элемент
        </button>
      </div>
    </motion.div>
  )
}

export default function BackgroundEditor({ open, onClose }) {
  const { blobs, setBlobs } = useBackgrounds()
  const { isDark } = useTheme()
  const containerRef = useRef(null)
  const previewRef = useRef(null)
  const contentRef = useRef(null)
  const [dragging, setDragging] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [previewExpanded, setPreviewExpanded] = useState(true)
  const [selectedTool, setSelectedTool] = useState('circle')
  const [selectedBlob, setSelectedBlob] = useState(null)
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 })

  // Send events to BackgroundRenderer when modal opens/closes
  React.useEffect(() => {
    if (open) {
      window.dispatchEvent(new CustomEvent('bg-edit-open'))
      document.body.classList.add('modal-open')
    } else {
      window.dispatchEvent(new CustomEvent('bg-edit-close'))
      document.body.classList.remove('modal-open')
    }

    return () => {
      document.body.classList.remove('modal-open')
    }
  }, [open])

  const addBlob = () => {
    const newBlob = {
      color: '#7c3aed', 
      size: 30, 
      x: 50, 
      y: 50, 
      opacity: 0.8,
      type: selectedTool
    }
    setBlobs([...blobs, newBlob])
  }

  const updateBlob = (i, key, val) => {
    const arr = [...blobs]
    arr[i][key] = val
    setBlobs(arr)
  }

  const removeBlob = (i) => {
    setBlobs(blobs.filter((_, idx) => idx !== i))
  }

  const reset = () => {
    setBlobs([])
    localStorage.removeItem('user_background_blobs')
    setSelectedBlob(null)
  }

  const handleMouseDown = (i, e) => {
    if (!previewRef.current) return
    
    const rect = previewRef.current.getBoundingClientRect()
    const blob = blobs[i]
    
    const elementCenterX = rect.left + (rect.width * blob.x / 100)
    const elementCenterY = rect.top + (rect.height * blob.y / 100)
    const offsetX = e.clientX - elementCenterX
    const offsetY = e.clientY - elementCenterY
    
    setDragOffset({ x: offsetX, y: offsetY })
    setDragging(i)
  }

  const handleMouseUp = () => {
    setDragging(null)
  }

  const handleMouseMove = (e) => {
    if (dragging === null) return
    if (!previewRef.current) return
    const rect = previewRef.current.getBoundingClientRect()
    
    const xPercent = ((e.clientX - rect.left - dragOffset.x) / rect.width) * 100
    const yPercent = ((e.clientY - rect.top - dragOffset.y) / rect.height) * 100
    
    updateBlob(dragging, 'x', Math.max(0, Math.min(100, xPercent)))
    updateBlob(dragging, 'y', Math.max(0, Math.min(100, yPercent)))
  }

  const togglePreviewSize = () => {
    setPreviewExpanded(!previewExpanded)
  }

  const handleBlobClick = (i, e) => {
    e.stopPropagation()
    setSelectedBlob(i)
    setContextMenuPos({ x: e.clientX, y: e.clientY })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 modal-overlay modal-z-90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            ref={containerRef}
            className="w-full h-full flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              ref={contentRef}
              className="w-full max-w-4xl max-h-[90vh] glass rounded-3xl shadow-xl border border-white/20 overflow-hidden flex flex-col"
            >
              {/* Header */}
              <motion.div 
                className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <div>
                  <h2 className="text-xl font-semibold">Редактор фона</h2>
                  <p className="text-sm text-muted">Настройте светящиеся элементы фона</p>
                </div>
                <button 
                  onClick={onClose}
                  className="glass rounded-full p-2 hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </motion.div>
              
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto content-scroll p-6">
                {/* Панель инструментов */}
                <motion.div 
                  className="mb-6 p-4 glass rounded-2xl"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <div className="flex items-center gap-6 flex-wrap">
                    <span className="text-sm font-medium text-muted">Инструменты:</span>
                  
                    {/* Выбор типа фигуры */}
                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => setSelectedTool('circle')}
                        className={`p-3 rounded-xl transition-all glass ${
                          selectedTool === 'circle' 
                            ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' 
                            : 'hover:bg-white/10'
                        }`}
                        title="Круг"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Circle size={18} />
                      </motion.button>
                      
                      <motion.button
                        onClick={() => setSelectedTool('square')}
                        className={`p-3 rounded-xl transition-all glass ${
                          selectedTool === 'square' 
                            ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' 
                            : 'hover:bg-white/10'
                        }`}
                        title="Квадрат"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Square size={18} />
                      </motion.button>
                    </div>
                    
                    {/* Кнопки действий */}
                    <div className="flex gap-3 ml-auto">
                      <motion.button 
                        onClick={addBlob} 
                        className="px-4 py-2 glass rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Plus size={16} />
                        Добавить
                      </motion.button>
                      <motion.button 
                        onClick={reset} 
                        className="px-4 py-2 glass rounded-xl hover:bg-red-500/20 transition-colors flex items-center gap-2 text-red-400"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <RotateCcw size={16} />
                        Сбросить
                      </motion.button>
                    </div>
                  </div>
                </motion.div>

                {/* Контекстное меню */}
                <AnimatePresence>
                  {selectedBlob !== null && blobs[selectedBlob] && (
                    <CompactBlobMenu
                      blob={blobs[selectedBlob]}
                      onUpdate={(key, value) => updateBlob(selectedBlob, key, value)}
                      onDelete={() => {
                        removeBlob(selectedBlob)
                        setSelectedBlob(null)
                      }}
                      position={contextMenuPos}
                      onClose={() => setSelectedBlob(null)}
                      previewRef={previewRef}
                    />
                  )}
                </AnimatePresence>

                <motion.div 
                  className={`flex gap-6 ${previewExpanded ? 'flex-col' : 'flex-row'} mb-6`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  {/* Область предварительного просмотра */}
                  <motion.div 
                    className={`${previewExpanded ? 'flex-1' : 'w-full'} flex flex-col`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-muted">
                        Предварительный просмотр {blobs.length > 0 && `(${blobs.length} элементов)`}
                      </span>
                      <motion.button
                        onClick={togglePreviewSize}
                        className="glass rounded-xl p-2 hover:bg-white/10 transition-colors"
                        title={previewExpanded ? 'Сжать область предварительного просмотра' : 'Развернуть область предварительного просмотра'}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {previewExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                      </motion.button>
                    </div>
                    <div 
                      ref={previewRef}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                      onMouseDown={(e) => e.preventDefault()}
                      className={`relative overflow-hidden glass rounded-2xl ${
                        previewExpanded ? 'min-h-[400px]' : 'flex-1 min-h-[300px]'
                      }`}
                    >
                      {blobs.map((b, i) => (
                        <motion.div
                          key={i}
                          onClick={(e) => handleBlobClick(i, e)}
                          onMouseDown={(e) => {
                            e.stopPropagation()
                            handleMouseDown(i, e)
                          }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: b.opacity, scale: 1 }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          style={{
                            position: 'absolute',
                            left: `${b.x}%`,
                            top: `${b.y}%`,
                            width: `${b.size}vmin`,
                            height: `${b.size}vmin`,
                            background: b.color,
                            borderRadius: b.type === 'circle' ? '50%' : '12px',
                            transform: 'translate(-50%, -50%)',
                            cursor: dragging === i ? 'grabbing' : 'grab',
                            filter: 'blur(20px)'
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>

                {/* Дополнительные инструкции */}
                <motion.div 
                  className="glass rounded-2xl p-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 }}
                >
                  <h3 className="text-sm font-medium text-muted mb-2">Как использовать:</h3>
                  <ul className="text-sm text-muted space-y-1 list-disc list-inside">
                    <li>Выберите тип фигуры (круг или квадрат)</li>
                    <li>Нажмите "Добавить" чтобы создать новый элемент</li>
                    <li>Перетаскивайте элементы мышью для изменения позиции</li>
                    <li>Нажмите на элемент для открытия настроек</li>
                    <li>Настройте цвет, размер и прозрачность в контекстном меню</li>
                    <li>Используйте "Сбросить" чтобы удалить все элементы</li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}