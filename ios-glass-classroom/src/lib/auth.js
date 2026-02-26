// lib/auth.js

const MAIN_KEY = 'glassroom_user'
const ACCOUNTS_KEY = 'glassroom_accounts'

// Получение основного юзера
export function getUser() {
  return JSON.parse(localStorage.getItem(MAIN_KEY) || 'null')
}

// Получение всех аккаунтов
export function getAllAccounts() {
  const main = getUser()
  const others = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')
  return main ? [main, ...others] : others
}

// Регистрация (основной аккаунт)
export function signUp({ first_name, second_name, last_name, email, password, role, avatar }) {
  const user = {
    first_name,
    second_name,
    last_name,
    email,
    password,
    role,
    avatar,
    authed: true
  }
  localStorage.setItem(MAIN_KEY, JSON.stringify(user))
  return user
}

// Вход в основной аккаунт
export function signIn({ email, password }) {
  const user = JSON.parse(localStorage.getItem(MAIN_KEY) || 'null')
  if (!user) throw new Error('User not found. Please sign up first.')
  if (user.email !== email || user.password !== password) {
    throw new Error('Invalid credentials')
  }
  localStorage.setItem(MAIN_KEY, JSON.stringify({ ...user, authed: true }))
  return { ...user, authed: true }
}

// Добавление нового аккаунта
export function addAccount({ email, password }) {
  let accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]')
  if (accounts.find(a => a.email === email)) {
    throw new Error('Account already added')
  }
  const account = { email, password, name: email.split('@')[0], authed: true }
  accounts.push(account)
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  return account
}

// Выход со всех аккаунтов
export function signOut() {
  localStorage.removeItem(MAIN_KEY)
  localStorage.removeItem(ACCOUNTS_KEY)
}