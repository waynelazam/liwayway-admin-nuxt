export interface User { name: string, email: string, role: string }
const KEY = 'liwayway.session'

/** Mock auth. Replace signIn with a call to your API (e.g. $fetch('/api/login')). */
export function useSession() {
  const user = useState<User | null>('user', () => {
    try { const raw = sessionStorage.getItem(KEY); return raw ? JSON.parse(raw) : null } catch { return null }
  })

  async function signIn(email: string, password: string) {
    await new Promise(r => setTimeout(r, 700))
    if (password.length < 6) throw new Error('That email and password don’t match. Check them and try again.')
    user.value = { name: 'Wayne Lazam', email, role: 'CEO' }
    try { sessionStorage.setItem(KEY, JSON.stringify(user.value)) } catch {}
    return user.value
  }

  function signOut() {
    user.value = null
    try { sessionStorage.removeItem(KEY) } catch {}
  }

  return { user: readonly(user), signIn, signOut }
}
