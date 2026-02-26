// useMediaStream.js
import { useState, useRef, useCallback, useEffect } from 'react'

export function useMediaStream() {
  const videoRef = useRef(null)
  const [isVideoEnabled, setIsVideoEnabled] = useState(true)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [stream, setStream] = useState(null)
  const [isInitialized, setIsInitialized] = useState(false)
  const [hasPermission, setHasPermission] = useState(false)

  const initializeMedia = useCallback(async () => {
    try {
      console.log('Initializing media stream...')
      
      // Останавливаем предыдущий поток если есть
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      })
      
      console.log('Media stream obtained:', mediaStream)
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
        // Ждем загрузку метаданных видео
        videoRef.current.onloadedmetadata = () => {
          console.log('Video metadata loaded')
          videoRef.current.play().catch(console.error)
        }
      }
      
      setStream(mediaStream)
      setIsInitialized(true)
      setHasPermission(true)
      
      // Устанавливаем начальные состояния
      const videoTrack = mediaStream.getVideoTracks()[0]
      const audioTrack = mediaStream.getAudioTracks()[0]
      
      if (videoTrack) setIsVideoEnabled(videoTrack.enabled)
      if (audioTrack) setIsAudioEnabled(audioTrack.enabled)
      
    } catch (error) {
      console.error('Error accessing media devices:', error)
      // Продолжаем работу в демо-режиме
      setIsInitialized(true)
      setHasPermission(false)
    }
  }, [stream])

  const toggleVideo = useCallback(() => {
    if (stream && hasPermission) {
      const videoTracks = stream.getVideoTracks()
      if (videoTracks.length > 0) {
        videoTracks[0].enabled = !videoTracks[0].enabled
        setIsVideoEnabled(videoTracks[0].enabled)
      }
    } else {
      // В демо-режиме просто меняем состояние
      setIsVideoEnabled(!isVideoEnabled)
    }
  }, [stream, hasPermission, isVideoEnabled])

  const toggleAudio = useCallback(() => {
    if (stream && hasPermission) {
      const audioTracks = stream.getAudioTracks()
      if (audioTracks.length > 0) {
        audioTracks[0].enabled = !audioTracks[0].enabled
        setIsAudioEnabled(audioTracks[0].enabled)
      }
    } else {
      // В демо-режиме просто меняем состояние
      setIsAudioEnabled(!isAudioEnabled)
    }
  }, [stream, hasPermission, isAudioEnabled])

  const stopMedia = useCallback(() => {
    if (stream) {
      console.log('Stopping media stream...')
      stream.getTracks().forEach(track => {
        track.stop()
        console.log('Track stopped:', track.kind)
      })
      setStream(null)
    }
  }, [stream])

  useEffect(() => {
    if (!isInitialized) {
      initializeMedia()
    }

    return () => {
      if (stream) {
        stopMedia()
      }
    }
  }, [initializeMedia, stopMedia, isInitialized, stream])

  return {
    videoRef,
    isVideoEnabled,
    isAudioEnabled,
    toggleVideo,
    toggleAudio,
    stopMedia,
    isInitialized,
    hasPermission
  }
}