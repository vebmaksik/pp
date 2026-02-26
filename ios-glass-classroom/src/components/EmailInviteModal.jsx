import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Plus, Trash2 } from 'lucide-react';
import GlassCard from './GlassCard';
import { useTheme } from '../context/ThemeContext';

export default function EmailInviteModal({ isOpen, onClose, onInvite }) {
  const { isDark } = useTheme()
  const [emails, setEmails] = useState(['']);

  useEffect(() => {
    if (isOpen) {
      setEmails(['']);
    }
  }, [isOpen]);

  const handleClose = () => {
    setEmails(['']);
    onClose();
  };

  const addEmail = () => {
    setEmails(prev => [...prev, '']);
  };

  const updateEmail = (index, value) => {
    setEmails(prev => prev.map((email, i) => i === index ? value : email));
  };

  const removeEmail = (index) => {
    setEmails(prev => prev.filter((_, i) => i !== index));
  };

  const handleInvite = () => {
    const validEmails = emails.filter(email => email.trim() !== '');
    if (validEmails.length === 0) return;
    onInvite(validEmails);
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-2xl"
            onClick={e => e.stopPropagation()}
          >
            <GlassCard className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Пригласить на курс</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Введите email-адреса для приглашения</p>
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

              <div className="space-y-3">
                {emails.map((email, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Mail size={16} className="text-blue-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => updateEmail(idx, e.target.value)}
                      placeholder="Введите email..."
                      className="input glass px-3 py-2 rounded w-full text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                    {emails.length > 1 && (
                      <button onClick={() => removeEmail(idx)} className="glass rounded-full p-1 text-gray-900 dark:text-white">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={addEmail} className="glass rounded-full px-2 py-1 flex items-center gap-1 text-gray-900 dark:text-white">
                  <Plus size={14} /> <span className="text-xs">Добавить Email</span>
                </button>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleClose}
                  className={`px-4 py-2 rounded-full flex-1 transition-colors ${
                    isDark 
                      ? 'bg-gray-700 text-white hover:bg-gray-800' 
                      : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                  }`}
                >
                  Отмена
                </button>
                <button
                  onClick={handleInvite}
                  className="bg-blue-500 text-white px-4 py-2 rounded-full flex-1 hover:bg-blue-600 transition-colors"
                >
                  Пригласить
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
