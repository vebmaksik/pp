// components/AttachmentModal.jsx
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, Link, HardDrive, FileText, Plus, Trash2 } from 'lucide-react'
import GlassCard from './GlassCard'
import { useTheme } from '../context/ThemeContext'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isStudent = () => __getRole() === 'STUDENT'

export default function AttachmentModal({ isOpen, onClose, onAttach }) {
  const { isDark } = useTheme()
  const [activeTab, setActiveTab] = useState('computer')
  const [files, setFiles] = useState([])
  const [links, setLinks] = useState([''])
  const [driveFiles, setDriveFiles] = useState([])

  if (!__isStudent()) return null

  useEffect(() => {
    if (isOpen) {
      setFiles([])
      setLinks([''])
      setDriveFiles([])
      setActiveTab('computer')
    }
  }, [isOpen])

  const handleClose = () => {
    setFiles([])
    setLinks([''])
    setDriveFiles([])
    setActiveTab('computer')
    onClose && onClose()
  }

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files || [])
    setFiles(prev => [...prev, ...selected])
    e.target.value = null
  }

  const removeFile = (index) => setFiles(prev => prev.filter((_, i) => i !== index))
  const addLink = () => setLinks(prev => [...prev, ''])
  const updateLink = (i, v) => setLinks(prev => prev.map((l, idx) => idx === i ? v : l))
  const removeLink = (i) => setLinks(prev => prev.filter((_, idx) => idx !== i))
  const removeDriveFile = (i) => setDriveFiles(prev => prev.filter((_, idx) => idx !== i))

  const openGoogleDrive = () => {
    const fake = { name: `Документ из Drive ${driveFiles.length + 1}.docx`, id: Date.now() }
    setDriveFiles(prev => [...prev, fake])
    window.open('https://drive.google.com', '_blank')
  }

  const handleSubmit = () => {
    // на всякий случай дубль-guard
    if (!__isStudent()) return
    const attachments = {
      files,
      links: links.filter(l => l && l.trim() !== ''),
      driveFiles
    }
    onAttach && onAttach(attachments)
    handleClose()
  }

  const TabButton = ({ icon: Icon, label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-colors ${active ? 'glass ring-1 ring-white/20 bg-white/10' : 'hover:bg-white/5'}`}
    >
      <Icon size={16} className={isDark ? 'text-white' : 'text-gray-700'} />
      <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-700'}`}>{label}</span>
    </button>
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm attachment-modal-overlay"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          data-attachment-modal="true"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassCard className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Прикрепить работу</h2>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Выберите способ прикрепления файлов</p>
                </div>
                <button 
                  onClick={handleClose} 
                  className={`glass rounded-full p-2 transition-colors flex items-center justify-center ${
                    isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
                  }`}
                  style={{
                    border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
                  }}
                >
                  <X size={18} className={isDark ? 'text-white' : 'text-gray-900'} />
                </button>
              </div>

              <div className="flex gap-2">
                <TabButton icon={Upload} label="Компьютер" active={activeTab === 'computer'} onClick={() => setActiveTab('computer')} />
                <TabButton icon={HardDrive} label="Google Drive" active={activeTab === 'drive'} onClick={() => setActiveTab('drive')} />
                <TabButton icon={Link} label="Ссылка" active={activeTab === 'link'} onClick={() => setActiveTab('link')} />
              </div>

              <div className="space-y-4">
                {activeTab === 'computer' && (
                  <div className="space-y-4">
                    <div className="glass rounded-2xl p-6 border-2 border-dashed border-white/20 hover:border-white/40 transition-colors">
                      <input id="file-input" type="file" multiple onChange={handleFileSelect} className="hidden" />
                      <label htmlFor="file-input" className="flex flex-col items-center gap-3 cursor-pointer">
                        <Upload size={32} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
                        <div className="text-center">
                          <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Выберите файлы</div>
                          <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>или перетащите их сюда</div>
                        </div>
                      </label>
                    </div>

                    {files.length > 0 && (
                      <div className="space-y-2">
                        <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Выбранные файлы:</div>
                        {files.map((file, idx) => (
                          <div key={idx} className="glass rounded-xl p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <FileText size={16} className={isDark ? 'text-white' : 'text-gray-700'} />
                              <div>
                                <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{file.name}</div>
                                <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                              </div>
                            </div>
                            <button onClick={() => removeFile(idx)} className="glass rounded-full p-1 hover:bg-red-500/20 transition-colors">
                              <Trash2 size={14} className="text-red-400" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'drive' && (
                  <div className="space-y-4">
                    <div className="glass rounded-2xl p-6 text-center">
                      <HardDrive size={48} className={`mx-auto mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                      <div className={`font-medium mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Google Drive</div>
                      <div className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Откройте Google Drive для выбора файлов</div>
                      <button onClick={openGoogleDrive} className={`glass rounded-xl px-6 py-3 hover:bg-white/10 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Открыть Google Drive
                      </button>
                    </div>

                    {driveFiles.length > 0 && (
                      <div className="space-y-2">
                        <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Файлы из Google Drive:</div>
                        {driveFiles.map((f, idx) => (
                          <div key={f.id || idx} className="glass rounded-xl p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <FileText size={16} className={isDark ? 'text-white' : 'text-gray-700'} />
                              <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{f.name}</div>
                            </div>
                            <button onClick={() => removeDriveFile(idx)} className="glass rounded-full p-1 hover:bg-red-500/20 transition-colors">
                              <Trash2 size={14} className="text-red-400" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'link' && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {links.map((l, idx) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            type="url"
                            value={l}
                            onChange={(e) => updateLink(idx, e.target.value)}
                            placeholder="Введите ссылку на файл..."
                            className={`flex-1 glass rounded-xl px-4 py-3 bg-transparent border border-white/10 focus:border-white/20 outline-none transition-colors ${
                              isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'
                            }`}
                          />
                          {links.length > 1 && (
                            <button onClick={() => removeLink(idx)} className="glass rounded-xl px-3 hover:bg-red-500/20 transition-colors">
                              <Trash2 size={16} className="text-red-400" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button onClick={addLink} className={`glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        <Plus size={16} className={isDark ? 'text-white' : 'text-gray-700'} />
                        Добавить ссылку
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <button onClick={handleClose} className={`flex-1 glass rounded-xl px-4 py-3 hover:bg-white/10 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>Отмена</button>
                <button onClick={handleSubmit} className={`flex-1 glass rounded-xl px-4 py-3 bg-blue-500/20 hover:bg-blue-500/30 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>Прикрепить</button>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
