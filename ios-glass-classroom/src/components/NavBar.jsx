import React, { useState, useEffect, useRef } from 'react'
import { LogOut, PlusCircle, X, Home, Book, Clock, Settings, Archive, UserPlus, MessageCircle, Video } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { signOut, getUser, getAllAccounts, addAccount, signUp } from '../lib/auth'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import { useNavigate } from 'react-router-dom'
import { createPortal } from 'react-dom'

export default function NavBar({ onNewCourse }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [accounts, setAccounts] = useState(getAllAccounts())
  const [showAddForm, setShowAddForm] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)
  const [error, setError] = useState('')
  const { t } = useLanguage()
  const { isDark } = useTheme()
  const navigate = useNavigate()
  const dropdownRef = useRef(null)
  const buttonRef = useRef(null)
  const [dropdownStyle, setDropdownStyle] = useState({})
  const [currentUser, setCurrentUser] = useState(getUser())

  const userName = currentUser ? `${currentUser.last_name} ${currentUser.first_name}` : 'Пользователь'

  // Закрытие dropdown при клике вне
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        isDropdownOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false)
        setShowAddForm(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isDropdownOpen])

  // Определяем мобильное устройство
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const menuVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, scale: 0.95 },
  }

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

  const handleNavigate = (path) => {
    navigate(path)
    setIsMenuOpen(false)
    setIsDropdownOpen(false)
  }

  // Добавление нового аккаунта
  const handleAddAccount = (e) => {
    e.preventDefault()
    const email = e.target.email.value.trim()
    const password = e.target.password.value.trim()
    try {
      addAccount({ email, password })
      setAccounts(getAllAccounts())
      setShowAddForm(false)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Переключение аккаунта
  const handleSwitchAccount = (acc) => {
    const newMain = acc
    const others = getAllAccounts().filter(a => a.email !== acc.email)
    localStorage.setItem('glassroom_user', JSON.stringify(newMain))
    localStorage.setItem('glassroom_accounts', JSON.stringify(others))
    setCurrentUser(newMain)
    setAccounts(getAllAccounts())
    setIsDropdownOpen(false)
  }

  // Удаление аккаунта
  const handleRemoveAccount = (acc) => {
    const others = accounts.filter(a => a.email !== acc.email)
    const main = currentUser.email === acc.email ? others[0] || null : currentUser
    localStorage.setItem('glassroom_user', JSON.stringify(main))
    localStorage.setItem('glassroom_accounts', JSON.stringify(others.filter(a => a.email !== main?.email)))
    setCurrentUser(main)
    setAccounts(getAllAccounts())
  }

  // Показ формы регистрации
  const handleShowSignUp = () => {
    setShowSignUp(true)
    setIsDropdownOpen(false)
  }

  const handleCloseSignUp = () => setShowSignUp(false)

  // Обновляем позицию dropdown
  const updateDropdownPosition = () => {
    if (!buttonRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const menuWidth = 224
    const margin = 8
    let left = rect.left
    if (left + menuWidth + margin > window.innerWidth) {
      left = Math.max(margin, window.innerWidth - menuWidth - margin)
    }
    if (left < margin) left = margin
    let top = rect.bottom + margin
    const menuEl = dropdownRef.current
    if (menuEl) {
      const menuHeight = menuEl.offsetHeight || 0
      if (top + menuHeight + margin > window.innerHeight) {
        top = rect.top - margin - menuHeight
      }
      if (top < margin) top = margin
    }
    setDropdownStyle({
      position: 'fixed',
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
      zIndex: 9999,
    })
  }

  useEffect(() => {
    if (!isDropdownOpen) return
    let rafId = 0
    const loop = () => {
      updateDropdownPosition()
      rafId = requestAnimationFrame(loop)
    }
    updateDropdownPosition()
    rafId = requestAnimationFrame(loop)
    window.addEventListener('resize', updateDropdownPosition)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', updateDropdownPosition)
    }
  }, [isDropdownOpen])

  // Dropdown через портал
  const renderDropdown = () => {
    if (!isDropdownOpen) return null
    return createPortal(
      <AnimatePresence>
        <motion.div
          ref={dropdownRef}
          className="glass rounded-xl p-3 w-56 shadow-xl flex flex-col gap-2"
          style={dropdownStyle}
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.12 }}
        >
          {accounts.map((acc, i) => {

  const displayName = acc.last_name && acc.first_name
    ? `${acc.last_name} ${acc.first_name[0]}.`
    : acc.email

  return (
    <div key={i} className="flex items-center justify-between gap-2">
      <button
        onClick={() => handleSwitchAccount(acc)}
        className={`glass px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
          acc.email === currentUser?.email ? 'bg-white/10' : ''
        } ${isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}
        style={{
          border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
        }}
      >
        <div className="w-6 h-6 rounded-full bg-white/20 overflow-hidden">
          <img
            alt="avatar"
            src={acc.avatar && acc.avatar.trim() !== '' 
              ? acc.avatar 
              : `https://api.dicebear.com/9.x/identicon/svg?seed=${acc.email}`}
            className="w-full h-full object-cover"
          />
        </div>
        <span className={`${isDark ? 'text-white' : 'text-gray-900'} truncate max-w-[120px]`}>{displayName}</span>
      </button>
      {acc.email !== currentUser?.email && (
        <button
          onClick={() => handleRemoveAccount(acc)}
          className="p-1 rounded-full hover:bg-red-500/20"
        >
          <X size={14} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} />
        </button>
      )}
    </div>
  )
})}


          {showAddForm ? (
            <form onSubmit={handleAddAccount} className="flex flex-col gap-2 mt-2">
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className={`glass rounded-lg px-3 py-2 text-sm bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
              />
              <input
                name="password"
                type="password"
                required
                placeholder="Пароль"
                className={`glass rounded-lg px-3 py-2 text-sm bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
              />
              {error && <div className="text-rose-300 text-xs">{error}</div>}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="submit"
                  className={`flex-1 glass px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}
                >
                  Войти
                </button>
                <button
                  type="button"
                  onClick={() => { setShowAddForm(false); setError('') }}
                  className="glass p-2 rounded-lg hover:bg-red-500/20"
                >
                  <X size={16} className={isDark ? 'text-white' : 'text-gray-900'} />
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className={`w-full glass px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors mt-2 ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
              }`}
              style={{
                border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
              }}
            >
              <UserPlus size={16} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} />
              <span className={isDark ? 'text-white' : 'text-gray-900'}>Добавить аккаунт</span>
            </button>
          )}

          <button
            onClick={handleShowSignUp}
            className={`w-full glass px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors mt-2 ${
              isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <UserPlus size={16} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} />
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{t('Создать аккаунт')}</span>
          </button>

          <div className="h-px bg-white/10 my-2"></div>

          <button
            onClick={() => { signOut(); setAccounts([]); setCurrentUser(null); location.href = '/signin' }}
            className={`w-full glass px-3 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors ${
              isDark ? 'hover:bg-red-500/20' : 'hover:bg-red-100'
            }`}
            style={{
              border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
            }}
          >
            <LogOut size={16} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> <span className={isDark ? 'text-white' : 'text-gray-900'}>{t('Выйти')}</span>
          </button>
        </motion.div>
      </AnimatePresence>,
      document.body
    )
  }

  // Портал формы регистрации
  const renderSignUpPortal = () => {
    if (!showSignUp) return null
    return createPortal(
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass p-6 rounded-2xl w-[min(400px,90vw)]"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <button
              onClick={handleCloseSignUp}
              className="absolute -top-3 -right-3 glass rounded-full p-1 hover:bg-red-500/20 transition-colors"
            >
              <X size={18} />
            </button>
            <SignUpForm onClose={handleCloseSignUp} setAccounts={setAccounts} setCurrentUser={setCurrentUser} />
          </motion.div>
        </motion.div>
      </AnimatePresence>,
      document.body
    )
  }

  // Мобильная версия
  if (isMobile) {
    return (
      <>
        <motion.div
          className="glass fixed top-4 left-4 right-4 z-50 rounded-full px-4 py-2 flex items-center justify-between gap-3 shadow-glass shine cursor-pointer"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => navigate('/my-courses')}
          style={{
            position: 'fixed',
            top: '16px',
            left: '16px',
            right: '16px',
            zIndex: 50
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation(); // Предотвращаем всплытие события
                setIsMenuOpen(true)
              }}
              className="w-8 h-8 rounded-xl flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"
            >
              <div className="w-5 h-5 rounded-lg bg-white/30"></div>
            </button>
            <span className="text-sm text-ink/80">Glassroom</span>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Предотвращаем всплытие события
                onNewCourse()
              }} 
              className="glass px-3 py-1.5 rounded-full text-sm flex items-center gap-2"
            >
              <PlusCircle size={16} /> {t('create_course')}
            </button>
            <div 
              className="w-7 h-7 rounded-full bg-white/20 overflow-hidden ring-1 ring-white/20"
              onClick={(e) => e.stopPropagation()} // Предотвращаем всплытие события
            >
              <img alt="avatar" src={`https://api.dicebear.com/9.x/identicon/svg?seed=${currentUser?.email || 'guest'}`} />
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative glass p-6 rounded-2xl flex flex-col gap-4 w-72"
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute -top-3 -right-3 glass rounded-full p-1 hover:bg-red-500/20 transition-colors"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 overflow-hidden ring-1 ring-white/20">
                    <img alt="avatar" src={`https://api.dicebear.com/9.x/identicon/svg?seed=${currentUser?.email || 'guest'}`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium truncate max-w-[150px]">{userName}</div>
                  </div>
                </div>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/overview')}
                >
                  <Home size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('overview')}
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/my-courses')}
                >
                  <Book size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('my_courses')}
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/recent')}
                >
                  <Clock size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('recent')}
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/chat')}
                >
                  <MessageCircle size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> Чат
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/meet')}
                >
                  <Video size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> Мит
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/settings')}
                >
                  <Settings size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('settings')}
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className="glass px-4 py-3 rounded-xl flex items-center gap-3 text-ink hover:bg-white/10 transition-colors"
                  onClick={() => handleNavigate('/archive')}
                >
                  <Archive size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('Архив')}
                </motion.button>

                <motion.button
                  variants={itemVariants}
                  className={`glass px-4 py-3 rounded-xl flex items-center gap-3 hover:bg-red-500/20 transition-colors mt-4 ${isDark ? 'text-white' : 'text-gray-900'}`}
                  onClick={() => { signOut(); setAccounts([]); setCurrentUser(null); location.href = '/signin' }}
                >
                  <LogOut size={18} className={isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'} /> {t('sign_out')}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
  }

  // Десктопная версия
  return (
    <>
      <motion.div
        className="glass fixed top-4 left-4 right-4 z-50 rounded-full px-6 py-3 flex items-center justify-between gap-3 shadow-glass shine cursor-pointer"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={() => navigate('/my-courses')}
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          right: '16px',
          zIndex: 50
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
            <div className="w-5 h-5 rounded-lg bg-white/30"></div>
          </div>
          <span className="text-sm text-ink/80">Glassroom</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              ref={buttonRef}
              onClick={(e) => {
                e.stopPropagation(); // Предотвращаем всплытие события
                setIsDropdownOpen(!isDropdownOpen)
              }}
              className={`glass px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-colors ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-gray-100'
              }`}
              style={{
                border: isDark ? '1px solid rgba(107, 114, 128, 0.4)' : '1px solid rgba(107, 114, 128, 0.3)'
              }}
            >
              <span className={`${isDark ? 'text-white' : 'text-ink'} truncate max-w-[120px]`}>{userName}</span>
              <svg
                className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''} ${isDark ? 'text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'text-gray-900'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <div 
            className="w-7 h-7 rounded-full bg-white/20 backdrop-blur overflow-hidden ring-1 ring-white/20 flex items-center justify-center text-xs font-medium"
            onClick={(e) => e.stopPropagation()} // Предотвращаем всплытие события
          >
            {currentUser?.avatar ? (
              <img 
                alt="avatar" 
                src={currentUser.avatar} 
                className="w-full h-full object-cover"
              />
            ) : (
              <span>{currentUser?.first_name?.[0] || "?"}</span>
            )}
          </div>
        </div>
      </motion.div>

      {renderDropdown()}
      {renderSignUpPortal()}
    </>
  )
}

// Компонент формы регистрации для портала (без изменений)
function SignUpForm({ onClose, setAccounts, setCurrentUser }) {
  const [error, setError] = useState('')
  const nav = useNavigate()
  const { isDark } = useTheme()

  const onSubmit = (e) => {
    e.preventDefault()
    const first_name = e.target.first_name.value.trim()
    const second_name = e.target.second_name.value.trim()
    const last_name = e.target.last_name.value.trim()
    const email = e.target.email.value.trim()
    const password = e.target.password.value.trim()
    const role = e.target.role.value

    if (!role) { 
      setError('Please select a role') 
      return 
    }

    if (password.length < 6) { 
      setError('Password must be at least 6 characters') 
      return 
    }

    try {
      const user = signUp({ first_name, second_name, last_name, email, password, role })
      setCurrentUser(user)
      setAccounts(getAllAccounts())
      onClose()
      nav('/courses')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <h2 className={`text-xl font-semibold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>Создать аккаунт</h2>

      <input 
        name="last_name" 
        placeholder="Фамилия" 
        required 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
      />
      <input 
        name="first_name" 
        placeholder="Имя" 
        required 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
      />
      <input 
        name="second_name" 
        placeholder="Отчество" 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
      />

      <input 
        name="email" 
        type="email" 
        placeholder="Email" 
        required 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
      />
      <input 
        name="password" 
        type="password" 
        placeholder="Пароль" 
        required 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
      />

      <select 
        name="role" 
        required 
        className={`glass px-3 py-2 rounded-lg bg-white/5 ${isDark ? 'text-white' : 'text-gray-900'}`}
      >
        <option value="">Выберите роль</option>
        <option value="STUDENT">Студент</option>
        <option value="TEACHER">Преподаватель</option>
      </select>

      {error && <div className="text-rose-300 text-xs">{error}</div>}
      <div className="flex gap-2">
        <button 
          type="submit" 
          className={`flex-1 glass px-3 py-2 rounded-lg hover:bg-white/10 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Создать
        </button>
        <button 
          type="button" 
          onClick={onClose} 
          className={`glass px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}
        >
          Отмена
        </button>
      </div>
    </form>
  )
}