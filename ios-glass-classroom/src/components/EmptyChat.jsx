// EmptyChat.jsx
import React from 'react'
import { MessageCircle, User, Clock } from 'lucide-react'

export default function EmptyChat() {
  return (
    <div className="glass rounded-3xl h-full flex flex-col">
      {/* Шапка пустого чата */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="glass rounded-full p-2">
            <User size={20} />
          </div>
          <div>
            <h3 className="font-semibold">Выберите чат</h3>
            <p className="text-xs text-muted">Начните общение</p>
          </div>
        </div>
      </div>

      {/* Область сообщений */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="glass rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <MessageCircle size={32} className="text-muted" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Выберите чат для общения</h3>
          <p className="text-muted mb-6">Выберите чат из списка слева чтобы начать переписку</p>
          
          <div className="glass rounded-2xl p-4 max-w-md mx-auto text-left">
            <div className="flex items-center gap-3 mb-3">
              <Clock size={16} className="text-muted" />
              <span className="text-sm font-medium">Как использовать чат:</span>
            </div>
            <ul className="text-sm text-muted space-y-2">
              <li>• Выберите чат из списка слева</li>
              <li>• Отправляйте текстовые сообщения</li>
              <li>• Общайтесь с преподавателями и студентами</li>
              <li>• Получайте уведомления о новых сообщениях</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Пустая форма отправки сообщения */}
      <div className="p-4 border-t border-white/10">
        <div className="flex gap-2 opacity-50">
          <button className="glass rounded-2xl p-2 cursor-not-allowed">
            <MessageCircle size={16} />
          </button>
          <div className="flex-1">
            <div className="w-full glass rounded-2xl px-4 py-2 text-muted">
              Выберите чат чтобы начать общение...
            </div>
          </div>
          <button className="glass rounded-2xl p-2 cursor-not-allowed">
            <MessageCircle size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}