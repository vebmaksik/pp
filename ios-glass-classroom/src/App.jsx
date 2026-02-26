import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { ChatPhotosProvider } from './context/ChatPhotosContext'
import { ChatBackgroundsProvider } from './context/ChatBackgroundsContext'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Layout from './pages/Layout'
import Overview from './pages/Overview'
import MyCourses from './pages/MyCourses'
import Recent from './pages/Recent'
import Settings from './pages/Settings'
import CourseDetail from './pages/CourseDetail'
import AssignmentDetail from './pages/AssignmentDetail'
import Grades from './pages/Grades'
import ArchivedCourses from './pages/ArchivedCourses'
import Chat from './pages/Chat'
import Meet from './pages/Meet'

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ChatPhotosProvider>
          <ChatBackgroundsProvider>
          <Routes>
            {/* Правильный redirect */}
            <Route path="/" element={<Navigate to="/my-courses" replace />} />
            
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            
            <Route element={<Layout />}>
              {/* Добавьте основной маршрут */}
         
              <Route path="/overview" element={<Overview />} />
              <Route path="/my-courses" element={<MyCourses />} />
              <Route path="/archived" element={<ArchivedCourses />} />
              <Route path="/recent" element={<Recent />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/course/:id" element={<CourseDetail />} />
              <Route path="/course/:courseId/assignment/:assignmentId" element={<AssignmentDetail />} />
              <Route path="/course/:courseId/assignment/:assignmentId/grades" element={<Grades />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/chat/:chatId" element={<Chat />} />
              <Route path="/meet" element={<Meet />} />
              <Route path="*" element={<Navigate to="/my-courses" replace />} />
            </Route>
          </Routes>
          </ChatBackgroundsProvider>
        </ChatPhotosProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
