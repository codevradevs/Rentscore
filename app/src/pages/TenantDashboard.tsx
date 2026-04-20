import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle, FileCheck, ThumbsUp, BadgeCheck, TrendingUp, Clock, Home, ChevronRight, LogOut } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '../context/AuthContext'
import { tenantApi } from '../lib/api'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Profile = any

export default function TenantDashboard() {
  const { user, logout, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState<Profile>(null)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authLoading && !user) { navigate('/auth'); return }
    if (!authLoading && user?.role !== 'tenant') { navigate('/landlord-dashboard'); return }
    if (user) {
      tenantApi.getProfile()
        .then(setProfile)
        .catch((e) => setError(e.message))
        .finally(() => setFetching(false))
    }
  }, [user, authLoading, navigate])

  const handleLogout = () => { logout(); navigate('/') }

  if (authLoading || fetching) {
    return (
      <div className="min-h-screen bg-[#F4F2EE] pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#D4A02F] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#6F6A63]">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F4F2EE] pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <Link to="/auth" className="btn-accent">Sign in again</Link>
        </div>
      </div>
    )
  }

  const score = profile?.score ?? 500
  const verifications = profile?.verifications ?? {}
  const rentHistory = profile?.rentHistory ?? []
  const onTimeCount = rentHistory.filter((h: { paidOnTime: boolean }) => h.paidOnTime).length
  const onTimeRate = rentHistory.length ? Math.round((onTimeCount / rentHistory.length) * 100) : 0

  // Score ring: max 850, map to strokeDashoffset (264 = empty, 0 = full)
  const ringOffset = Math.round(264 - (score / 850) * 264)

  const scoreBreakdown = [
    { label: 'On-time Payments', value: onTimeRate, color: '#22c55e' },
    { label: 'Income Stability', value: verifications.incomeProof ? 80 : 30, color: '#3b82f6' },
    { label: 'Landlord Reviews', value: Math.min(rentHistory.length * 25, 100), color: '#D4A02F' },
    { label: 'Verification Level', value: Math.round(((profile?.verificationLevel ?? 0) / 4) * 100), color: '#8b5cf6' },
  ]

  const scoreLabel = score >= 750 ? 'Reliable Tenant' : score >= 600 ? 'Average Tenant' : 'Building Score'
  const scoreBadgeColor = score >= 750 ? 'bg-green-100 text-green-700' : score >= 600 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-12 max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
          <div>
            <span className="micro-label mb-2 block">Tenant Dashboard</span>
            <h1 className="text-3xl lg:text-4xl font-bold text-[#111111]">Welcome, {user?.name}</h1>
            <p className="text-[#6F6A63] mt-1">{user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/marketplace" className="btn-accent flex items-center gap-2">
              Browse listings <ChevronRight className="w-4 h-4" />
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium border border-[#111111]/10 text-[#6F6A63] hover:bg-[#111111]/5 transition-colors">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Score card */}
          <div className="lg:col-span-1 bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)] flex flex-col items-center text-center">
            <p className="micro-label mb-6">Your RentScore</p>
            <div className="relative w-44 h-44 mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="42%" fill="none" stroke="#E5E5E5" strokeWidth="8" />
                <circle cx="50%" cy="50%" r="42%" fill="none" stroke="#D4A02F" strokeWidth="8"
                  strokeLinecap="round" strokeDasharray="264" strokeDashoffset={ringOffset}
                  style={{ transition: 'stroke-dashoffset 1.5s ease-out' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-[#111111]">{score}</span>
                <span className="text-xs text-[#6F6A63]">/ 850</span>
              </div>
            </div>
            <Badge className={`${scoreBadgeColor} mb-2`}>{scoreLabel}</Badge>
            <p className="text-sm text-[#6F6A63] mb-6">Verification level: {profile?.verificationLevel ?? 0}/4</p>
            <div className="w-full space-y-3">
              {scoreBreakdown.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#6F6A63]">{s.label}</span>
                    <span className="font-medium text-[#111111]">{s.value}%</span>
                  </div>
                  <div className="h-1.5 bg-[#F4F2EE] rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: s.color, transition: 'width 1s ease-out' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: CheckCircle, label: 'On-time Rate', value: `${onTimeRate}%`, color: 'text-green-600', bg: 'bg-green-50' },
                { icon: Home, label: 'Properties Rented', value: String(rentHistory.length), color: 'text-blue-600', bg: 'bg-blue-50' },
                { icon: TrendingUp, label: 'RentScore', value: String(score), color: 'text-[#D4A02F]', bg: 'bg-amber-50' },
                { icon: Clock, label: 'Verification', value: `${profile?.verificationLevel ?? 0}/4`, color: 'text-purple-600', bg: 'bg-purple-50' },
              ].map(({ icon: Icon, label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-2xl p-4`}>
                  <Icon className={`w-5 h-5 ${color} mb-2`} />
                  <p className="text-xl font-bold text-[#111111]">{value}</p>
                  <p className="text-xs text-[#6F6A63]">{label}</p>
                </div>
              ))}
            </div>

            {/* Verification status */}
            <div className="bg-white rounded-[28px] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
              <h3 className="font-bold text-[#111111] mb-4">Verification Progress</h3>
              <div className="space-y-3">
                {[
                  { icon: BadgeCheck, label: 'National ID', key: 'nationalId' },
                  { icon: FileCheck, label: 'Income Proof', key: 'incomeProof' },
                  { icon: ThumbsUp, label: 'Phone Number', key: 'phone' },
                  { icon: CheckCircle, label: 'KRA PIN', key: 'kraPin' },
                ].map(({ icon: Icon, label, key }) => {
                  const done = verifications[key] ?? false
                  return (
                    <div key={label} className="flex items-center justify-between p-3 bg-[#F4F2EE] rounded-xl">
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${done ? 'text-green-600' : 'text-[#6F6A63]'}`} />
                        <span className="text-sm font-medium text-[#111111]">{label}</span>
                      </div>
                      <Badge className={done ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
                        {done ? 'Verified' : 'Pending'}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Score tips */}
            <div className="bg-[#111111] rounded-[28px] p-6 text-white">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#D4A02F]" /> Improve your score
              </h3>
              <div className="space-y-3">
                {[
                  !verifications.kraPin && { tip: 'Add your KRA PIN to boost verification level', points: '+15' },
                  !verifications.incomeProof && { tip: 'Upload income proof documents', points: '+20' },
                  !verifications.nationalId && { tip: 'Verify your National ID', points: '+25' },
                  rentHistory.length === 0 && { tip: 'Add your first rental history entry', points: '+30' },
                ].filter(Boolean).slice(0, 3).map((item) => item && (
                  <div key={item.tip} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                    <span className="text-[#D4A02F] font-bold text-sm flex-shrink-0">{item.points}</span>
                    <p className="text-sm text-[#B9B3AA]">{item.tip}</p>
                  </div>
                ))}
                {!verifications.kraPin && !verifications.incomeProof && !verifications.nationalId ? null : (
                  <p className="text-sm text-[#B9B3AA] text-center">Great job! Keep paying rent on time to grow your score.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Rental history */}
        <div className="mt-6 bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
          <h3 className="font-bold text-[#111111] text-xl mb-6">Rental History</h3>
          {rentHistory.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-4xl mb-3">🏠</p>
              <p className="text-[#6F6A63] text-sm">No rental history yet. Add your past rentals to boost your score.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {rentHistory.map((r: { address: string; duration: string; amount: number; paidOnTime: boolean; review: string }, i: number) => (
                <div key={i} className="flex flex-col md:flex-row md:items-center gap-4 p-5 bg-[#F4F2EE] rounded-2xl">
                  <div className="w-10 h-10 bg-[#D4A02F]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Home className="w-5 h-5 text-[#D4A02F]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#111111]">{r.address}</p>
                    <p className="text-xs text-[#6F6A63]">{r.duration} · Ksh {r.amount?.toLocaleString()}/mo</p>
                    {r.review && <p className="text-xs text-[#6F6A63] mt-1 italic">"{r.review}"</p>}
                  </div>
                  <Badge className={r.paidOnTime ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
                    {r.paidOnTime ? 'On Time' : 'Late Payments'}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
