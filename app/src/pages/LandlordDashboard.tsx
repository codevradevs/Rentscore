import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield, Star, Eye, MessageCircle, TrendingUp, Users, Home, Plus, CheckCircle, BarChart3, LogOut } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '../context/AuthContext'
import { propertiesApi, reviewsApi } from '../lib/api'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObj = any

export default function LandlordDashboard() {
  const { user, logout, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [listings, setListings] = useState<AnyObj[]>([])
  const [viewings, setViewings] = useState<AnyObj[]>([])
  const [fetching, setFetching] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) { navigate('/auth'); return }
    if (!authLoading && user?.role === 'tenant') { navigate('/tenant-dashboard'); return }
    if (user) {
      Promise.all([propertiesApi.getMine(), reviewsApi.getMyViewings()])
        .then(([props, views]) => { setListings(props); setViewings(views) })
        .catch(console.error)
        .finally(() => setFetching(false))
    }
  }, [user, authLoading, navigate])

  const handleLogout = () => { logout(); navigate('/') }

  const handleViewingStatus = async (id: string, status: string) => {
    await reviewsApi.updateViewing(id, status)
    setViewings((prev) => prev.map((v) => v._id === id ? { ...v, status } : v))
  }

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

  const totalViews = listings.reduce((s: number, p: AnyObj) => s + (p.views || 0), 0)
  const totalInquiries = listings.reduce((s: number, p: AnyObj) => s + (p.inquiries || 0), 0)
  const pendingViewings = viewings.filter((v) => v.status === 'pending')

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />
      <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-12 max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">
          <div>
            <span className="micro-label mb-2 block">Landlord Dashboard</span>
            <h1 className="text-3xl lg:text-4xl font-bold text-[#111111]">Welcome, {user?.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-[#D4A02F] text-white flex items-center gap-1">
                <Shield className="w-3 h-3" /> Verified Landlord
              </Badge>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to="/marketplace" className="btn-accent flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add listing
            </Link>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium border border-[#111111]/10 text-[#6F6A63] hover:bg-[#111111]/5 transition-colors">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Eye, label: 'Total Views', value: totalViews.toLocaleString(), color: 'text-blue-600', bg: 'bg-blue-50' },
            { icon: MessageCircle, label: 'Total Inquiries', value: String(totalInquiries), color: 'text-[#D4A02F]', bg: 'bg-amber-50' },
            { icon: Home, label: 'Active Listings', value: String(listings.length), color: 'text-green-600', bg: 'bg-green-50' },
            { icon: Users, label: 'Pending Viewings', value: String(pendingViewings.length), color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className={`${bg} rounded-2xl p-5`}>
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <p className="text-2xl font-bold text-[#111111]">{value}</p>
              <p className="text-xs text-[#6F6A63]">{label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* My listings */}
          <div className="lg:col-span-2 bg-white rounded-[28px] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-[#111111] text-xl">My Listings</h3>
              <Link to="/marketplace" className="text-sm text-[#D4A02F] hover:text-[#B88A28] transition-colors">View all</Link>
            </div>
            {listings.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-4xl mb-3">🏠</p>
                <p className="text-[#6F6A63] text-sm">No listings yet. Add your first property.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {listings.map((p: AnyObj) => (
                  <div key={p._id} className="flex gap-4 p-4 bg-[#F4F2EE] rounded-2xl">
                    <img src={p.images[0]?.url} alt={p.title} className="w-20 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-[#111111] text-sm truncate">{p.title}</p>
                        <Badge className={p.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} >
                          {p.availability ? 'Active' : 'Unavailable'}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#6F6A63] mb-2">{p.location?.area}, {p.location?.county} · Ksh {p.price?.toLocaleString()}/mo</p>
                      <div className="flex items-center gap-4 text-xs text-[#6F6A63]">
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {p.views} views</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {p.inquiries} inquiries</span>
                        <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" /> {p.type}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Verification & boost */}
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-[28px] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
              <h3 className="font-bold text-[#111111] mb-4">Verification Status</h3>
              <div className="space-y-3">
                {[
                  { label: 'National ID', done: true },
                  { label: 'Property Ownership', done: true },
                  { label: 'Phone Verified', done: true },
                  { label: 'Background Check', done: false },
                ].map(({ label, done }) => (
                  <div key={label} className="flex items-center justify-between p-3 bg-[#F4F2EE] rounded-xl">
                    <div className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 ${done ? 'text-green-600' : 'text-[#6F6A63]'}`} />
                      <span className="text-sm text-[#111111]">{label}</span>
                    </div>
                    <Badge className={done ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}>
                      {done ? 'Done' : 'Pending'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] rounded-[28px] p-6 text-white">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#D4A02F]" /> Boost your listing
              </h3>
              <p className="text-sm text-[#B9B3AA] mb-4">Get 3× more views by featuring your listing at the top of search results.</p>
              <Button className="w-full bg-[#D4A02F] hover:bg-[#B88A28] text-white rounded-full">
                Boost for Ksh 500/week
              </Button>
            </div>
          </div>
        </div>

        {/* Viewing requests */}
        <div className="mt-6 bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
          <h3 className="font-bold text-[#111111] text-xl mb-6">
            Viewing Requests
            {pendingViewings.length > 0 && (
              <span className="ml-2 text-xs bg-[#D4A02F] text-white px-2 py-0.5 rounded-full">{pendingViewings.length} pending</span>
            )}
          </h3>
          {viewings.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-[#6F6A63] text-sm">No viewing requests yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-[#111111]/5">
                    <th className="pb-3 text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Tenant</th>
                    <th className="pb-3 text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Property</th>
                    <th className="pb-3 text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Message</th>
                    <th className="pb-3 text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Status</th>
                    <th className="pb-3 text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]/5">
                  {viewings.map((v: AnyObj) => (
                    <tr key={v._id}>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#D4A02F]/10 rounded-full flex items-center justify-center text-[#D4A02F] font-bold text-sm">
                            {v.tenantId?.name?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#111111]">{v.tenantId?.name}</p>
                            <p className="text-xs text-[#6F6A63]">{v.tenantId?.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-[#6F6A63]">{v.propertyId?.title}</td>
                      <td className="py-4 text-sm text-[#6F6A63] max-w-xs truncate">{v.message || '—'}</td>
                      <td className="py-4">
                        <Badge className={
                          v.status === 'approved' ? 'bg-green-100 text-green-700' :
                          v.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }>
                          {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="py-4">
                        {v.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleViewingStatus(v._id, 'approved')}
                              className="rounded-full text-xs h-7 px-3 bg-green-600 hover:bg-green-700 text-white">
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleViewingStatus(v._id, 'rejected')}
                              className="rounded-full text-xs h-7 px-3 border-red-200 text-red-600 hover:bg-red-50">
                              Reject
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Landlord score info */}
        <div className="mt-6 bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
          <h3 className="font-bold text-[#111111] text-xl mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#D4A02F] fill-[#D4A02F]" /> Your Landlord Score
          </h3>
          <p className="text-[#6F6A63] text-sm mb-4">
            Your landlord score is calculated from tenant reviews. The more positive reviews you receive, the higher your score — and the more tenants will trust your listings.
          </p>
          <div className="flex items-center gap-4 p-4 bg-[#F4F2EE] rounded-2xl">
            <div className="text-4xl font-bold text-[#D4A02F]">750</div>
            <div>
              <p className="font-semibold text-[#111111]">Good Standing</p>
              <p className="text-xs text-[#6F6A63]">Based on tenant reviews. Ask tenants to leave reviews to improve your score.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
