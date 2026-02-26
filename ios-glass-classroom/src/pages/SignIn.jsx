// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { motion } from 'framer-motion'
// import GlassCard from '../components/GlassCard'
// import { signIn } from '../lib/auth'

// export default function SignIn() {
//   const nav = useNavigate()
//   const [error, setError] = React.useState('')

//   function onSubmit(e) {
//     e.preventDefault()
//     const email = e.target.email.value.trim()
//     const password = e.target.password.value.trim()
//     try {
//       signIn({ email, password })
//       nav('/courses')
//     } catch (err) {
//       setError(err.message)
//     }
//   }

//   return (
//     <div className="min-h-screen text-ink flex items-center justify-center relative">
//       <motion.div
//         className="fixed inset-0 -z-10 bg-mesh"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//       />
//       <div
//         className="fixed -z-10 w-[90vmin] h-[90vmin] rounded-full blur-3xl opacity-20 left-1/2 -translate-x-1/2 -top-32"
//         style={{ background: 'var(--gradient-1)' }}
//       />
//       <GlassCard className="w-[min(420px,94vw)] p-8 rounded-3xl">
//         <div className="text-center mb-6">
//           <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 backdrop-blur grid place-items-center mb-3">
//             <div className="w-7 h-7 rounded-xl bg-white/30" />
//           </div>
//           <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
//             Добро пожаловать в Glassroom
//           </h1>
//           <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//             Войдите чтобы продолжить
//           </p>
//         </div>
//         <form onSubmit={onSubmit} className="space-y-4">
//           <div className="space-y-2">
//             <label className="text-sm text-gray-700 dark:text-gray-300">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               required
//               className="glass w-full rounded-xl px-4 py-3 outline-none focus:ring-2 
//                          ring-white/20 bg-white/5 text-gray-900 dark:text-white 
//                          placeholder-gray-500 dark:placeholder-gray-400"
//               placeholder="you@school.edu"
//             />
//           </div>
//           <div className="space-y-2">
//             <label className="text-sm text-gray-700 dark:text-gray-300">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               required
//               className="glass w-full rounded-xl px-4 py-3 outline-none focus:ring-2 
//                          ring-white/20 bg-white/5 text-gray-900 dark:text-white 
//                          placeholder-gray-500 dark:placeholder-gray-400"
//               placeholder="••••••••"
//             />
//           </div>
//           {error && <div className="text-rose-500 text-xs">{error}</div>}
//           <button
//             type="submit"
//             className="w-full rounded-xl px-4 py-3 glass hover:scale-[1.01] 
//                        active:scale-[0.99] transition font-medium text-gray-900 dark:text-white"
//           >
//             Войти
//           </button>
//           <div className="text-center text-xs text-gray-600 dark:text-gray-400">
//             Нет аккаунта?{' '}
//             <Link className="underline" to="/signup">
//               Создайте
//             </Link>
//           </div>
//         </form>
//       </GlassCard>
//     </div>
//   )
// }

// src/pages/SignIn.jsx
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SignIn() {
  const navigate = useNavigate()
  useEffect(() => {
    navigate('/signup', { replace: true })
  }, [navigate])

  return null
}
