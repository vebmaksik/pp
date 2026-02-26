import React from 'react'
import { 
  Home, 
  FolderClosed, 
  Clock, 
  Settings, 
  Archive, 
  MessageCircle, 
  Video, 
  BookOpen, 
  BarChart3, 
  Calendar,
  Users,
  FileText
} from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const Item = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `rounded-2xl px-3 py-2.5 flex items-center gap-2.5 transition ${
      isActive ? 'ring-1 ring-white/20 bg-white/5' : 'hover:bg-white/5'
    }`}
  >
    <Icon size={16} />
    <span className="text-sm">{label}</span>
  </NavLink>
)

export default function Sidebar() {
  const location = useLocation()
  const { t } = useLanguage()
  const isCourseDetail = location.pathname.startsWith('/course/') && !location.pathname.includes('/assignment/')
  const isChat = location.pathname.startsWith('/chat')
  const isMeet = location.pathname.startsWith('/meet')

  // Основной навбар со всеми страницами
  const mainNavigation = (
    <aside className="hidden md:flex md:flex-col gap-3 w-40 lg:w-56 p-3 sticky top-24 h-[calc(100vh-8rem)] flex-shrink-0 overflow-y-auto">
      {/* Основные разделы */}
      <div className="space-y-1">
        <Item to="/overview" icon={BarChart3} label="Расписание" />
        <Item to="/my-courses" icon={BookOpen} label="Мои курсы" />
        <Item to="/archived" icon={Archive} label="Архив" />
        <Item to="/recent" icon={Clock} label="Недавние" />
      </div>

      {/* Разделитель */}
      <div className="h-px bg-white/10 my-2"></div>

      {/* Коммуникации */}
      <div className="space-y-1">
        <Item to="/chat" icon={MessageCircle} label="Чат" />
        <Item to="/meet" icon={Video} label="Мит" />
      </div>

      {/* Разделитель */}
      <div className="h-px bg-white/10 my-2"></div>

      {/* Настройки */}
      <div className="space-y-1">
        <Item to="/settings" icon={Settings} label="Настройки" />
      </div>
    </aside>
  )

  // Для всех страниц показываем полный сайдбар
  return mainNavigation
}