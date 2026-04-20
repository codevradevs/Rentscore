import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Home, Eye, EyeOff } from 'lucide-react'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'tenant' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
      } else {
        await register(form)
      }
      navigate(form.role === 'landlord' ? '/landlord-dashboard' : '/tenant-dashboard')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F2EE] flex items-center justify-center px-4 py-20">
      <div className="grain-overlay" />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[#D4A02F] rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#111111]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>RentScore</span>
          </Link>
          <h1 className="text-3xl font-bold text-[#111111]">{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
          <p className="text-[#6F6A63] mt-2 text-sm">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }} className="text-[#D4A02F] font-medium hover:underline">
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>

        <div className="bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Full name</label>
                  <input
                    required
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Phone number</label>
                  <input
                    required
                    type="tel"
                    placeholder="+254 7XX XXX XXX"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">I am a</label>
                  <select
                    value={form.role}
                    onChange={(e) => set('role', e.target.value)}
                    className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                  >
                    <option value="tenant">Tenant</option>
                    <option value="landlord">Landlord</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Email address</label>
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  required
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  className="w-full px-4 py-3 pr-12 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6F6A63]">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-6 pt-6 border-t border-[#111111]/5">
              <p className="text-xs text-[#6F6A63] text-center mb-3">Test accounts</p>
              <div className="space-y-2">
                <button
                  onClick={() => setForm(f => ({ ...f, email: 'amina.osei@gmail.com', password: 'password123' }))}
                  className="w-full text-xs px-3 py-2 bg-[#F4F2EE] rounded-lg text-[#6F6A63] hover:bg-[#111111]/5 transition-colors text-left"
                >
                  🏠 Tenant: amina.osei@gmail.com / password123
                </button>
                <button
                  onClick={() => setForm(f => ({ ...f, email: 'james@rentscore.co.ke', password: 'password123' }))}
                  className="w-full text-xs px-3 py-2 bg-[#F4F2EE] rounded-lg text-[#6F6A63] hover:bg-[#111111]/5 transition-colors text-left"
                >
                  🔑 Landlord: james@rentscore.co.ke / password123
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
