// Overview.jsx - обновленная версия
import React, { useEffect, useState } from 'react'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']

const scheduleByDay = {
  Понедельник: [
    { subject: 'Математика', teacher: 'Иванов И.И.', room: '101' },
    { subject: 'Физика', teacher: 'Петров П.П.', room: '202' },
    { subject: 'Информатика', teacher: 'Смирнова А.А.', room: '303' },
    { subject: 'Литература', teacher: 'Кузнецова Н.Н.', room: '110' },
    { subject: 'Английский язык', teacher: 'Белова О.О.', room: '204' },
  ],
  Вторник: [
    { subject: 'Биология', teacher: 'Сидоров С.С.', room: '305' },
    { subject: 'География', teacher: 'Михайлова Л.Л.', room: '120' },
    { subject: 'Алгебра', teacher: 'Новиков В.В.', room: '101' },
    { subject: 'Физкультура', teacher: 'Орлов Д.Д.', room: 'спортзал' },
    { subject: 'ИЗО', teacher: 'Климова Е.Е.', room: '207' },
  ],
  Среда: [
    { subject: 'Химия', teacher: 'Козлова Т.Т.', room: '110' },
    { subject: 'История', teacher: 'Романов А.А.', room: '115' },
    { subject: 'Геометрия', teacher: 'Лебедев М.М.', room: '101' },
    { subject: 'Музыка', teacher: 'Горбунова И.И.', room: '308' },
    { subject: 'ОБЖ', teacher: 'Филатов П.П.', room: '212' },
  ],
  Четверг: [
    { subject: 'Русский язык', teacher: 'Васильева Н.Н.', room: '102' },
    { subject: 'Физика (лаборатория)', teacher: 'Петров П.П.', room: 'лаборатория 2' },
    { subject: 'Обществознание', teacher: 'Морозова Е.Е.', room: '118' },
    { subject: 'Технология', teacher: 'Соловьёв К.К.', room: '202' },
    { subject: 'Литература', teacher: 'Кузнецова Н.Н.', room: '110' },
  ],
  Пятница: [
    { subject: 'Английский язык', teacher: 'Белова О.О.', room: '204' },
    { subject: 'Математика', teacher: 'Иванов И.И.', room: '101' },
    { subject: 'Информатика', teacher: 'Смирнова А.А.', room: '303' },
    { subject: 'Химия (лаборатория)', teacher: 'Козлова Т.Т.', room: 'лаборатория 1' },
    { subject: 'Физкультура', teacher: 'Орлов Д.Д.', room: 'спортзал' },
  ],
  Суббота: [
    { subject: 'Повторение', teacher: 'Иванов И.И.', room: '101' },
    { subject: 'Проекты', teacher: 'Смирнова А.А.', room: '303' },
    { subject: 'Кружок программирования', teacher: 'Лебедев М.М.', room: '404' },
    { subject: 'Английский', teacher: 'Белова О.О.', room: '204' },
    { subject: 'ИЗО', teacher: 'Климова Е.Е.', room: '207' },
  ],
  Воскресенье: [
    { subject: 'Выходной', teacher: '-', room: '-' },
  ],
}

const FIRST_LESSON_START = { hours: 8, minutes: 30 } 
const LESSON_DURATION_MIN = 90 
const BREAK_DURATION_MIN = 15

function minutesToHHMM(totalMinutes) {
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  const hh = String(h).padStart(2, '0')
  const mm = String(m).padStart(2, '0')
  return `${hh}:${mm}`
}

function buildTimesForCount(count) {
  const startOfDayMinutes = FIRST_LESSON_START.hours * 60 + FIRST_LESSON_START.minutes
  const times = []
  for (let i = 0; i < count; i++) {
    const lessonStart = startOfDayMinutes + i * (LESSON_DURATION_MIN + BREAK_DURATION_MIN)
    const lessonEnd = lessonStart + LESSON_DURATION_MIN
    times.push(`${minutesToHHMM(lessonStart)} — ${minutesToHHMM(lessonEnd)}`)
  }
  return times
}

function getCurrentDayIndex() {
  // JavaScript: 0 - воскресенье, 1 - понедельник, ..., 6 - суббота
  // Преобразуем к нашему формату: 0 - понедельник, 6 - воскресенье
  const jsDayIndex = new Date().getDay();
  return jsDayIndex === 0 ? 6 : jsDayIndex - 1;
}

export default function Schedule() {
  const { isDark } = useTheme()
  const [currentDayIndex, setCurrentDayIndex] = useState(getCurrentDayIndex())
  const [times, setTimes] = useState([])

  const currentDay = days[currentDayIndex]
  const currentSchedule = scheduleByDay[currentDay] || []

  useEffect(() => {
    setTimes(buildTimesForCount(currentSchedule.length))
  }, [currentDayIndex])

  const nextDay = () => {
    setCurrentDayIndex((prev) => (prev + 1) % days.length)
  }

  const prevDay = () => {
    setCurrentDayIndex((prev) => (prev - 1 + days.length) % days.length)
  }

  // Функция для получения сегодняшней даты в формате "День недели, число месяц"
  const getTodayDateString = () => {
    const today = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    return today.toLocaleDateString('ru-RU', options);
  }

  return (
    <div className="space-y-6 content-scroll main-content-container">
      <GlassCard className="flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Расписание</div>
          <div className="text-muted text-sm">Расписание занятий на неделю</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="text-xs glass rounded-full px-3 py-1">{currentDay}</div>
          {currentDayIndex === getCurrentDayIndex() && (
            <div className="text-xs text-muted">Сегодня</div>
          )}
        </div>
      </GlassCard>

      {/* Панель переключения дней */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={prevDay}
            className="glass rounded-full p-2 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="flex items-center gap-2 py-2">
            {days.map((day, index) => (
              <button
                key={day}
                onClick={() => setCurrentDayIndex(index)}
                className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
                  index === currentDayIndex
                    ? 'glass ring-1 ring-white/20 bg-white/10 font-medium'
                    : index === getCurrentDayIndex()
                    ? 'bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30'
                    : 'hover:bg-white/5'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <button
            onClick={nextDay}
            className="glass rounded-full p-2 hover:bg-white/10 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </GlassCard>

      {/* Расписание текущего дня */}
      <motion.div
        key={currentDay}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <GlassCard className="p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">{currentDay}</h2>
            <p className="text-muted">
              {currentDayIndex === getCurrentDayIndex() 
                ? `Сегодня, ${getTodayDateString()}`
                : 'Расписание занятий'
              }
            </p>
          </div>

          <div className="space-y-4">
            {currentSchedule.map((lesson, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {lesson.subject !== 'Выходной' ? (
                      <>
                        <div className="text-lg font-mono font-bold text-blue-400 min-w-20">
                          {times[index] || '-'}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{lesson.subject}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted">
                            <span>{lesson.teacher}</span>
                            <span>{lesson.room}</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 text-center py-8">
                        <h3 className="font-semibold text-xl mb-2 text-muted">Выходной день</h3>
                        <p className="text-muted">Занятий нет</p>
                      </div>
                    )}
                  </div>
                  {lesson.subject !== 'Выходной' && (
                    <div className="glass rounded-full px-3 py-1 text-sm">
                      {index + 1} пара
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}