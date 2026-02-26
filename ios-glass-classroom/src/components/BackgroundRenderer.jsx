import React from 'react'
import { useBackgrounds } from '../context/BackgroundContext'

function BackgroundRenderer() {
  const { blobs, setBlobs } = useBackgrounds()
  const [editMode, setEditMode] = React.useState(false)
  const dragging = React.useRef({ idx: -1, offsetX:0, offsetY:0 })

  React.useEffect(() => {
    const onOpen = () => setEditMode(true)
    const onClose = () => setEditMode(false)
    window.addEventListener('bg-edit-open', onOpen)
    window.addEventListener('bg-edit-close', onClose)
    return () => {
      window.removeEventListener('bg-edit-open', onOpen)
      window.removeEventListener('bg-edit-close', onClose)
    }
  }, [])

  // mouse/touch handlers for dragging
  React.useEffect(() => {
    const onMove = (e) => {
      if (dragging.current.idx === -1) return
      e.preventDefault()
      const clientX = e.touches ? e.touches[0].clientX : e.clientX
      const clientY = e.touches ? e.touches[0].clientY : e.clientY
      const width = window.innerWidth
      const height = window.innerHeight
      const xPercent = Math.max(0, Math.min(100, (clientX / width) * 100))
      const yPercent = Math.max(0, Math.min(100, (clientY / height) * 100))
      setBlobs(prev => {
        const c = [...prev]
        if (!c[dragging.current.idx]) return c
        c[dragging.current.idx] = { 
          ...c[dragging.current.idx], 
          x: xPercent, 
          y: yPercent,
          type: c[dragging.current.idx].type || 'circle'
        }
        return c
      })
    }
    const onUp = (e) => {
      if (dragging.current.idx === -1) return
      try { localStorage.setItem('user_background_blobs', JSON.stringify(blobs)) } catch(e){}
      dragging.current.idx = -1
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', onMove, {passive:false})
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchend', onUp)
    }
  }, [blobs])

  const startDrag = (e, idx) => {
    if (!editMode) return
    e.preventDefault()
    dragging.current.idx = idx
  }

  // Функция для вычисления border-radius как в BackgroundEditor
  const getBorderRadius = (blob) => {
    if (blob.type === 'circle') return '50%'
    if (blob.borderRadius) return `${blob.borderRadius}%`
    return '12px' // значение по умолчанию для квадратов
  }

  return (
    <>
      {blobs.map((b, i) => {
        const size = (b.size || 30) + 'vmin'
        const left = (b.x ?? 50) + '%'
        const top = (b.y ?? 50) + '%'
        const type = b.type || 'circle'
        
        const styleBase = {
  position: 'fixed',
  left: `${b.x}%`,
  top: `${b.y}%`, 
  width: `${b.size || 30}vmin`,
  height: `${b.size || 30}vmin`,
  transform: 'translate(-50%, -50%)',
  borderRadius: b.type === 'circle' ? '50%' : `${b.borderRadius || 0}%`,
  filter: 'blur(40px)',
  opacity: b.opacity || 0.25,
  zIndex: -20,
  backgroundColor: b.color || '#7c3aed'
}

        // Добавляем градиент только если он не мешает
        if (!b.color) {
          styleBase.background = `radial-gradient(circle at 30% 30%, #ff00aa 0%, rgba(255,255,255,0) 60%)`
        }

        // when in edit mode, elevate zIndex and allow pointer events
        const containerStyle = editMode ? { 
          ...styleBase, 
          pointerEvents: 'auto', 
          zIndex: 40, 
          cursor: 'grab', 
          boxShadow: '0 0 30px rgba(0,0,0,0.1)'
        } : { 
          ...styleBase, 
          pointerEvents: 'none' 
        }

        return (
          <div 
            key={i}
            onMouseDown={(e)=>startDrag(e,i)}
            onTouchStart={(e)=>startDrag(e,i)}
            style={containerStyle} 
          />
        )
      })}
      
      {/* show small helper when in edit mode */}
      {editMode && (
        <div style={{
          position:'fixed', 
          right:12, 
          bottom:12, 
          zIndex:60, 
          padding:'8px 10px', 
          borderRadius:12, 
          background:'rgba(0,0,0,0.5)', 
          color:'#fff', 
          fontSize:12
        }}>
          Режим редактирования фона: перетащите шары, чтобы изменить положение
        </div>
      )}
    </>
  )
}

export default BackgroundRenderer