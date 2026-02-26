import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import BackgroundEditor from '../components/BackgroundEditor'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Globe, 
  User, 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  Palette, 
  LogOut, 
  ChevronRight,
  ChevronDown,
  Eye,
  EyeOff,
  Download,
  Trash2
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

export default function Settings() {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const { language, changeLanguage, t } = useLanguage()
  const [notifications, setNotifications] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false)
  const [bgOpen, setBgOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/signin')
  }

  const SettingItem = ({ icon: Icon, title, subtitle, action, onClick, danger = false }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard 
        className={`settings-item p-4 hover:bg-white/5 transition-colors cursor-pointer ${danger ? 'hover:bg-red-500/10' : ''}`}
        onClick={onClick}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`glass rounded-full p-2 flex-shrink-0 ${danger ? 'bg-red-500/20' : ''}`}>
              <Icon size={18} className={danger ? 'text-red-400' : ''} />
            </div>
            <div>
              <div className={`font-medium ${danger ? 'text-red-400' : ''}`}>{title}</div>
              <div className="text-sm text-muted">{subtitle}</div>
            </div>
          </div>
          {action && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">{action}</span>
              <ChevronRight size={16} className="text-muted" />
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )

  const ToggleItem = ({ icon: Icon, title, subtitle, value, onChange }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="settings-item p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="glass rounded-full p-2 flex-shrink-0">
              <Icon size={18} />
            </div>
            <div>
              <div className="font-medium">{title}</div>
              <div className="text-sm text-muted">{subtitle}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onChange()
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              value ? 'bg-blue-500' : 'bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </GlassCard>
    </motion.div>
  )

  const LanguageSelector = () => {
    const languages = [
      { code: 'en', name: 'English', flag: '🇺🇸' },
      { code: 'ru', name: 'Русский', flag: '🇷🇺' },
      { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
      { code: 'fr', name: 'Français', flag: '🇫🇷' }
    ]

    const currentLanguage = languages.find(lang => lang.code === language) || languages[1]

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        <GlassCard 
          className="settings-item p-4 hover:bg-white/5 transition-colors cursor-pointer"
          onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="glass rounded-full p-2 flex-shrink-0">
                <Globe size={18} />
              </div>
              <div>
                <div className="font-medium">Язык</div>
                <div className="text-sm text-muted">Текущий: {currentLanguage.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">{currentLanguage.flag} {currentLanguage.name}</span>
              <ChevronDown 
                size={16} 
                className={`text-muted transition-transform duration-300 ease-out ${
                  isLanguageDropdownOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </div>
          </div>
        </GlassCard>

        <AnimatePresence>
          {isLanguageDropdownOpen && (
            <motion.div
              initial={{ 
                opacity: 0, 
                y: -10, 
                scale: 0.98
              }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1
              }}
              exit={{ 
                opacity: 0, 
                y: -10, 
                scale: 0.98
              }}
              transition={{ 
                duration: 0.25,
                ease: "easeOut"
              }}
              className="absolute top-full left-0 right-0 mt-2 z-50 language-dropdown-container"
              style={{
                willChange: 'transform, opacity',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <GlassCard className="p-2 overflow-hidden">
                <div className="space-y-1">
                  {languages.map((lang, index) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code)
                        setIsLanguageDropdownOpen(false)
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 flex items-center gap-3 hover:scale-[1.02] active:scale-[0.98] language-dropdown-item ${
                        language === lang.code 
                          ? 'bg-blue-500/20 text-blue-400' 
                          : 'hover:bg-white/10'
                      }`}
                      style={{
                        animationDelay: `${index * 50}ms`,
                        animation: 'fadeInUp 0.3s ease-out forwards'
                      }}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span className="text-sm">{lang.name}</span>
                      {language === lang.code && (
                        <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6 content-scroll">
      <GlassCard className="settings-item flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">{t('settings')}</div>
          <div className="text-muted text-sm">Управление настройками аккаунта</div>
        </div>
        <div className="text-xs glass rounded-full px-3 py-1">Аккаунт</div>
      </GlassCard>

      <div className="space-y-4">
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Профиль</h3>
          <SettingItem
            icon={User}
            title="Информация об аккаунте"
            subtitle="Обновите свои личные данные"
            action="Изменить"
            onClick={() => alert('Edit profile modal')}
          />
          
          <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Настройки</h3>
          <SettingItem
            icon={Palette}
            title="Настройка фона"
            subtitle="Добавить и настроить светящиеся шары фона"
            action="Открыть"
            onClick={() => setBgOpen(true)}
          />
          <LanguageSelector />
          <SettingItem
            icon={isDark ? Moon : Sun}
            title="Тема"
            subtitle={`Текущая: ${isDark ? 'Тёмная' : 'Светлая'}`}
            action={isDark ? 'Тёмная' : 'Светлая'}
            onClick={toggleTheme}
          />
          <ToggleItem
            icon={Bell}
            title="Уведомления"
            subtitle="Получать обновления о заданиях"
            value={notifications}
            onChange={() => setNotifications(!notifications)}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Конфиденциальность и безопасность</h3>
          <SettingItem
            icon={Shield}
            title="Настройки конфиденциальности"
            subtitle="Управление настройками приватности"
            action="Настроить"
            onClick={() => alert('Privacy settings modal')}
          />
          
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Аккаунт</h3>
          
          <SettingItem
            icon={LogOut}
            title="Выйти"
            subtitle="Выйти из аккаунта"
            action="Выйти"
            danger={true}
            onClick={handleLogout}
          />
        </div>
      </div>
      
      <BackgroundEditor 
        open={bgOpen} 
        onClose={() => setBgOpen(false)} 
      />
    </div>
  )
}