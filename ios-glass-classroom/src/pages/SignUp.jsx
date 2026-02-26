// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import GlassCard from '../components/GlassCard'
// import { signUp } from '../lib/auth'

// export default function SignUp() {
//   const nav = useNavigate()
//   const [error, setError] = React.useState('')

//   function onSubmit(e) {
//     e.preventDefault()

//     const first_name = e.target.first_name.value.trim()
//     const second_name = e.target.second_name.value.trim()
//     const last_name = e.target.last_name.value.trim()
//     const email = e.target.email.value.trim()
//     const password = e.target.password.value.trim()
//     const role = e.target.role.value
//     const avatar = e.target.avatar.value.trim()

//     if (!role) { 
//       setError('Please select a role') 
//       return 
//     }

//     if (password.length < 6) { 
//       setError('Password must be at least 6 characters') 
//       return 
//     }

//     try {
//       const user = signUp({
//         first_name,
//         second_name,
//         last_name,
//         email,
//         password,
//         role,   // оставляем только role
//         avatar  // ссылка на фото
//       })

//       console.log('✅ Registered user:', user)
//       nav('/courses')
//     } catch (err) {
//       setError(err.message)
//     }
//   }

//   return (
//     <div className="min-h-screen text-ink flex items-center justify-center relative">
//       <div className="fixed inset-0 -z-10 bg-mesh" />
//       <div
//         className="fixed -z-10 w-[90vmin] h-[90vmin] rounded-full blur-3xl opacity-20 left-1/2 -translate-x-1/2 -top-32"
//         style={{ background: 'var(--gradient-1)' }}
//       />
//       <div className="w-[min(520px,94vw)]">
//         <GlassCard className="p-8 rounded-3xl">
//           <div className="text-center mb-6">
//             <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 backdrop-blur grid place-items-center mb-3">
//               <div className="w-7 h-7 rounded-xl bg-white/30" />
//             </div>
//             <h1 className="text-2xl font-semibold">Создать аккаунт</h1>
//             <p className="text-sm text-muted mt-1">Join the class</p>
//           </div>

//           <form onSubmit={onSubmit} className="space-y-4">
//             {/* Фамилия */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Фамилия</label>
//               <input
//                 name="last_name"
//                 required
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="Иванов"
//               />
//             </div>

//             {/* Имя */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Имя</label>
//               <input
//                 name="first_name"
//                 required
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="Иван"
//               />
//             </div>

//             {/* Отчество */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Отчество</label>
//               <input
//                 name="second_name"
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="Иванович"
//               />
//             </div>

//             {/* Email */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 required
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="you@school.edu"
//               />
//             </div>

//             {/* Пароль */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Пароль</label>
//               <input
//                 type="password"
//                 name="password"
//                 required
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="••••••••"
//               />
//             </div>

//             {/* Аватар */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Ссылка на фото (аватар)</label>
//               <input
//                 type="url"
//                 name="avatar"
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//                 placeholder="https://example.com/avatar.png"
//               />
//             </div>

//             {/* Роль */}
//             <div className="space-y-2">
//               <label className="text-sm text-muted">Роль</label>
//               <select
//                 name="role"
//                 required
//                 className="glass w-full rounded-xl px-4 py-3 outline-none bg-white/5"
//               >
//                 <option value="">Выберите роль</option>
//                 <option value="STUDENT">Студент</option>
//                 <option value="TEACHER">Преподаватель</option>
//               </select>
//             </div>

//             {error && <div className="text-rose-300 text-xs">{error}</div>}

//             <button
//               type="submit"
//               className="w-full rounded-xl px-4 py-3 glass hover:scale-[1.01] active:scale-[0.99] transition font-medium"
//             >
//               Создать аккаунт
//             </button>

//             <div className="text-center text-xs text-muted">
//               Уже есть аккаунт?{' '}
//               <Link className="underline" to="/signin">
//                 Войти
//               </Link>
//             </div>
//           </form>
//         </GlassCard>
//       </div>
//     </div>
//   )
// }


import React from 'react'
import { useNavigate } from 'react-router-dom'
import GlassCard from '../components/GlassCard'
import { useTheme } from '../context/ThemeContext'


export default function SignUp() {
  const navigate = useNavigate()
  const { isDark } = useTheme()

  const setUserAndGo = (user) => {
    try {
      
      localStorage.removeItem('glassroom_accounts')

      
      localStorage.setItem('glassroom_user', JSON.stringify({ ...user, authed: true }))

      
      navigate('/main-window', { replace: true })
    } catch (e) {
      console.error('Failed to set user', e)
      alert('Не удалось сохранить пользователя в localStorage')
    }
  }

  const loginAsTeacher = () =>
    setUserAndGo({
      first_name: 'Иван',
      second_name: '',
      last_name: 'Петров',
      email: 'teacher@example.com',
      password: 'fixedpass',
      role: 'TEACHER',
      avatar: ''
    })

  const loginAsStudent = () =>
    setUserAndGo({
      first_name: 'Алексей',
      second_name: '',
      last_name: 'Смирнов',
      email: 'student@example.com',
      password: 'fixedpass',
      role: 'STUDENT',
      avatar: ''
    })

  return (
    <div className="min-h-screen text-ink flex items-center justify-center relative">
      {/* фон как в остальном приложении */}
      <div className="fixed inset-0 -z-10 bg-mesh" />
      <div
        className="fixed -z-10 w-[90vmin] h-[90vmin] rounded-full blur-3xl opacity-20 left-1/2 -translate-x-1/2 -top-32"
        style={{ background: 'var(--gradient-1)' }}
      />

      <GlassCard className="w-[min(420px,94vw)] p-8 rounded-3xl">
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 backdrop-blur grid place-items-center mb-3">
            <div className="w-7 h-7 rounded-xl bg-white/30" />
          </div>
          <h1 className="text-2xl font-semibold">
            Вход без регистрации
          </h1>
          <p className="text-sm text-muted mt-1">
            Выберите роль для входа
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={loginAsTeacher}
            className={`w-full rounded-2xl py-3 transition-colors ${
              isDark ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            Войти как преподаватель
          </button>

          <button
            onClick={loginAsStudent}
            className={`w-full rounded-2xl py-3 transition-colors ${
              isDark ? 'bg-purple-600 hover:bg-purple-500 text-white' : 'bg-purple-600 hover:bg-purple-500 text-white'
            }`}
          >
            Войти как ученик
          </button>
        </div>

        <p className="text-xs text-muted mt-4">
          Регистрация отключена. Используются общие тестовые аккаунты.
        </p>
      </GlassCard>
    </div>
  )
}

