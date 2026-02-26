// pages/ArchivedCourses.jsx
import React from 'react'
import { useCourses } from '../hooks/useCourses'
import CourseCard from '../components/CourseCard'
import GlassCard from '../components/GlassCard'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const __getRole = () => {
  try { return JSON.parse(localStorage.getItem('glassroom_user'))?.role ?? null } catch { return null }
}
const __isTeacher = () => __getRole() === 'TEACHER'
const __isStudent = () => __getRole() === 'STUDENT'

export default function ArchivedCourses() {
  const { getArchivedCourses, restoreCourse, deleteCourse, getColorClass, getCustomColorStyle } = useCourses()
  const archivedCourses = getArchivedCourses()
  const navigate = useNavigate()

  const handleRestoreCourse = (courseId) => {
    if (!__isTeacher()) return
    restoreCourse?.(courseId)
  }

  const handleDeleteCourse = (courseId) => {
    if (!__isTeacher()) return
    deleteCourse?.(courseId)
  }

  return (
    <div className="space-y-6 content-scroll">
      <GlassCard className="flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold">Архив курсов</div>
          <div className="text-muted text-sm">Архивированные курсы</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs glass rounded-full px-3 py-1">{archivedCourses.length} Курсов</div>
        </div>
      </GlassCard>

      {archivedCourses.length === 0 ? (
        <div className="text-center py-12 glass rounded-3xl">
          <p className="text-muted">Архив пуст</p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        >
          {archivedCourses.map(course => (
            <motion.div
              key={course.id}
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              className="h-48 flex w-full"
            >
              <CourseCard
                courseId={course.id}
                title={course.title}
                teacher={course.teacher}
                colorClass={getColorClass(course.color, course.id)}
                customColorStyle={getCustomColorStyle(course.color, course.id)}
                status="archive"
                onClick={() => navigate(`/course/${course.id}`)}
                onRestore={__isTeacher() ? handleRestoreCourse : undefined}
                onDelete={__isTeacher() ? handleDeleteCourse : undefined}
                showArchiveButton={false}
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
