// VideoGrid.jsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function VideoGrid({ participants, localVideoRef, localParticipantName, hasPermission, isVideoEnabled }) {
  const { isDark } = useTheme()
  const [currentPage, setCurrentPage] = useState(0)
  const [currentPageFocus, setCurrentPageFocus] = useState(0)
  const [expandedParticipant, setExpandedParticipant] = useState(null)
  const [animationDirection, setAnimationDirection] = useState('right')
  const [isVideoReady, setIsVideoReady] = useState(false)
  const participantsPerPage = 6

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  // Улучшенная проверка готовности видео
  useEffect(() => {
    const checkVideoReady = () => {
      if (localVideoRef.current && localVideoRef.current.srcObject) {
        setIsVideoReady(true)
      } else {
        setIsVideoReady(false)
      }
    }

    // Проверяем сразу
    checkVideoReady()

    // Периодически проверяем готовность видео
    const interval = setInterval(checkVideoReady, 100)
    
    // Очистка интервала
    return () => clearInterval(interval)
  }, [localVideoRef])

  const showVideoFallback = !hasPermission || !isVideoEnabled || !isVideoReady

  const totalPages = Math.max(1, Math.ceil(participants.length / participantsPerPage))
  const startIndex = currentPage * participantsPerPage
  const currentParticipants = participants.slice(startIndex, startIndex + participantsPerPage)

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleParticipantClick = (participant) => {
    if (expandedParticipant === participant) {
      setExpandedParticipant(null)
      setCurrentPage(0)
    } else {
      setExpandedParticipant(participant)
      setCurrentPageFocus(0)
    }
  }

  // Ограничение длины текста для отображения
  const truncateText = (text, maxLength = 12) => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength - 3) + '...'
    }
    return text
  }

  // Режим фокуса на участнике
  if (expandedParticipant) {
    const mainParticipant = expandedParticipant
    const otherParticipants = participants.filter(p => p !== mainParticipant)
    
    const otherParticipantsPerPage = 6
    const otherTotalPages = Math.max(1, Math.ceil(otherParticipants.length / otherParticipantsPerPage))
    const otherStartIndex = currentPageFocus * otherParticipantsPerPage
    const currentOtherParticipants = otherParticipants.slice(otherStartIndex, otherStartIndex + otherParticipantsPerPage)
    
    const allSlots = Array.from({ length: 6 })
    
    const nextOtherPage = () => {
      if (currentPageFocus < otherTotalPages - 1) {
        setAnimationDirection('right')
        setCurrentPageFocus(currentPageFocus + 1)
      }
    }

    const prevOtherPage = () => {
      if (currentPageFocus > 0) {
        setAnimationDirection('left')
        setCurrentPageFocus(currentPageFocus - 1)
      }
    }

    return (
      <div className="h-full flex flex-col overflow-hidden" style={{ height: '100%', minHeight: '0' }}>
        <div className="p-3 bg-white/95/20 border-b border-white/10 flex justify-between items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setExpandedParticipant(null)
              setCurrentPage(0)
            }}
            className="glass rounded-3xl px-3 py-1 text-sm flex items-center gap-2"
          >
            <ChevronLeft size={16} />
            Назад к сетке
          </motion.button>
          <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Режим фокуса: {truncateText(mainParticipant)}
          </span>
        </div>

        <div className="flex-1 flex flex-col gap-4 p-4 overflow-hidden" style={{ height: '100%', minHeight: '0' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ 
              duration: 0.4,
              ease: "easeOut"
            }}
            className="flex-1 bg-transparent rounded-3xl overflow-hidden relative border-2 border-blue-400/60 glass"
            style={{ aspectRatio: '16/9', minHeight: '200px' }}
          >
            {mainParticipant === 'Вы' ? (
              <>
                {/* Видео показывается ТОЛЬКО когда готово */}
                {!showVideoFallback ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/30 to-purple-900/30">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-2xl font-semibold text-gray-800">
                          {getInitials(mainParticipant)}
                        </span>
                      </div>
                      <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                        {!hasPermission ? 'Демо-режим' : !isVideoEnabled ? 'Камера выключена' : 'Подключение...'}
                      </p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className={`w-full h-full flex items-center justify-center ${
                isDark 
                  ? 'bg-gradient-to-br from-gray-800/90 to-gray-900' 
                  : 'bg-gradient-to-br from-white/90 to-gray-100'
              }`}>
                <div className="text-center p-2">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      duration: 0.4,
                      delay: 0.3,
                      ease: "easeOut"
                    }}
                    className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-2"
                  >
                    <span className={`text-3xl font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                      {getInitials(mainParticipant)}
                    </span>
                  </motion.div>
                  <p className={`text-lg truncate max-w-full px-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {truncateText(mainParticipant, 20)}
                  </p>
                </div>
              </div>
            )}
            <div className="absolute bottom-3 left-3 glass rounded-3xl px-3 py-1 text-lg max-w-[calc(100%-24px)]">
              <span className={`truncate block ${isDark ? 'text-white' : 'text-gray-800'}`}>{truncateText(mainParticipant, 20)}</span>
            </div>
          </motion.div>

          <div className="h-32 flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <h4 className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Другие участники</h4>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevOtherPage}
                  disabled={currentPageFocus === 0}
                  className={`p-1 rounded-full transition-all glass ${currentPageFocus === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`}
                >
                  <ChevronLeft size={12} />
                </motion.button>
                <span className="text-xs text-gray-400 glass rounded-3xl px-2 py-0.5">
                  {currentPageFocus + 1} / {otherTotalPages}
                </span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextOtherPage}
                  disabled={currentPageFocus === otherTotalPages - 1}
                  className={`p-1 rounded-full transition-all glass ${currentPageFocus === otherTotalPages - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`}
                >
                  <ChevronRight size={12} />
                </motion.button>
              </div>
            </div>

            <div className="flex gap-3 overflow-hidden" style={{ height: '100px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`focus-page-${currentPageFocus}`}
                  initial={{ 
                    opacity: 0, 
                    x: animationDirection === 'right' ? -50 : 50 
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ 
                    opacity: 0, 
                    x: animationDirection === 'right' ? 50 : -50 
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex gap-3 w-full"
                >
                  {allSlots.map((_, index) => {
                    const participant = currentOtherParticipants[index] || null
                    return (
                      <motion.div
                        key={`focus-slot-${index}`}
                        initial={{ 
                          opacity: 0, 
                          scale: 0.8,
                          x: animationDirection === 'right' ? -20 : 20
                        }}
                        animate={{ 
                          opacity: 1, 
                          scale: 1,
                          x: 0
                        }}
                        transition={{ 
                          duration: 0.4,
                          ease: "easeOut",
                          delay: index * 0.05
                        }}
                      onClick={() => participant && handleParticipantClick(participant)}
                      className={`w-32 h-full rounded-3xl overflow-hidden relative aspect-video border transition-all glass flex-shrink-0 ${
                        participant ? 'cursor-pointer hover:border-blue-400' : 'border-dashed border-gray-600/30'
                      } ${
                        participant === 'Вы' 
                          ? (hasPermission ? 'border-blue-400/60' : 'border-yellow-400/60')
                          : participant ? 'border-green-400/60' : ''
                      }`}
                    >
                      {participant ? (
                        participant === 'Вы' ? (
                          <>
                            {/* Видео показывается ТОЛЬКО когда готово */}
                            {!showVideoFallback ? (
                              <video
                                ref={localVideoRef}
                                autoPlay
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/30 to-purple-900/30">
                                <div className="text-center">
                                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-1">
                                    <span className="text-sm font-semibold text-gray-800">
                                      {getInitials(participant)}
                                    </span>
                                  </div>
                                  <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {!hasPermission ? 'Демо' : !isVideoEnabled ? 'Выкл' : '...'}
                                  </p>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className={`w-full h-full flex items-center justify-center ${
                            isDark 
                              ? 'bg-gradient-to-br from-gray-800/90 to-gray-900' 
                              : 'bg-gradient-to-br from-white/90 to-gray-100'
                          }`}>
                            <div className="text-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-1">
                                <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                                  {getInitials(participant)}
                                </span>
                              </div>
                              <p className={`text-xs truncate max-w-[80px] ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                {truncateText(participant)}
                              </p>
                            </div>
                          </div>
                        )
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/30 to-gray-100/30">
                          <div className="text-center opacity-40">
                            <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-1">
                              <span className="text-sm">+</span>
                            </div>
                            <p className="text-xs">Пустой слот</p>
                          </div>
                        </div>
                      )}
                      
                      {participant && (
                        <div className="absolute bottom-1 left-1 glass rounded-3xl px-2 py-0.5 text-xs max-w-[calc(100%-8px)]">
                          <span className={`truncate block ${isDark ? 'text-white' : 'text-gray-800'}`}>{truncateText(participant)}</span>
                        </div>
                      )}
                    </motion.div>
                  )
                })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Обычный режим с пагинацией
  return (
    <div className="h-full flex flex-col overflow-hidden" style={{ height: '100%', minHeight: '0' }}>
      <div className="flex justify-center items-center gap-3 p-2 bg-white/95/20 border-b border-white/10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevPage}
          disabled={currentPage === 0}
          className={`p-2 rounded-full transition-all glass ${
            currentPage === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'
          }`}
        >
          <ChevronLeft size={16} />
        </motion.button>
        
        <span className="text-xs text-gray-400 glass rounded-3xl px-3 py-1">
          {currentPage + 1} / {totalPages}
        </span>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextPage}
          disabled={currentPage === totalPages - 1}
          className={`p-2 rounded-full transition-all glass ${
            currentPage === totalPages - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'
          }`}
        >
          <ChevronRight size={16} />
        </motion.button>
      </div>

      <div className="grid grid-cols-3 grid-rows-2 gap-3 p-4" style={{ height: 'calc(100% - 40px)', minHeight: '400px', overflow: 'hidden' }}>
        <AnimatePresence mode="popLayout">
          {Array.from({ length: 6 }).map((_, index) => {
            const participant = currentParticipants[index] || null
            
            return (
              <motion.div
                key={`slot-${currentPage}-${index}`}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20, rotate: -5 }}
                transition={{ 
                  duration: 0.4,
                  ease: "easeOut",
                  delay: index * 0.05
                }}
                onClick={() => participant && handleParticipantClick(participant)}
                className={`rounded-3xl overflow-hidden relative aspect-square border transition-all glass ${
                  participant ? 'cursor-pointer hover:border-blue-400' : 'border-dashed border-gray-600/30'
                } ${
                  participant === 'Вы' 
                    ? (hasPermission ? 'border-blue-400/60' : 'border-yellow-400/60')
                    : participant ? 'border-green-400/60' : ''
                }`}
              >
                {participant ? (
                  participant === 'Вы' ? (
                    <>
                      {/* Видео показывается ТОЛЬКО когда готово */}
                      {!showVideoFallback ? (
                        <video
                          ref={localVideoRef}
                          autoPlay
                          muted
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/30 to-purple-900/30">
                          <div className="text-center">
                            <motion.div 
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ 
                                duration: 0.3,
                                delay: 0.2,
                                ease: "easeOut"
                              }}
                              className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-2"
                            >
                              <span className="text-lg font-semibold text-gray-800">
                                {getInitials(participant)}
                              </span>
                            </motion.div>
                            <p className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                              {!hasPermission ? 'Демо-режим' : !isVideoEnabled ? 'Камера выключена' : 'Подключение...'}
                            </p>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${
                      isDark 
                        ? 'bg-gradient-to-br from-gray-800/90 to-gray-900' 
                        : 'bg-gradient-to-br from-white/90 to-gray-100'
                    }`}>
                      <div className="text-center p-2">
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ 
                            duration: 0.3,
                            delay: 0.2,
                            ease: "easeOut"
                          }}
                          className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-2"
                        >
                          <span className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
                            {getInitials(participant)}
                          </span>
                        </motion.div>
                        <p className={`text-xs truncate max-w-[80px] ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {truncateText(participant)}
                        </p>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/30 to-gray-100/30">
                    <div className="text-center opacity-40">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-1">
                        <span className="text-lg">+</span>
                      </div>
                      <p className="text-xs">Пустой слот</p>
                    </div>
                  </div>
                )}
                
                {participant && (
                  <motion.div 
                    className="absolute bottom-2 left-2 glass rounded-3xl px-2 py-1 text-sm max-w-[calc(100%-16px)]"
                  >
                    <span className={`truncate block ${isDark ? 'text-white' : 'text-gray-800'}`}>{truncateText(participant)}</span>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}