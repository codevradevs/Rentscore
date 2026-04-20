import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = [
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Amenities', href: '/amenities' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  const handleLogout = () => { logout(); navigate('/') }
  const dashboardLink = user?.role === 'landlord' ? '/landlord-dashboard' : '/tenant-dashboard'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F4F2EE]/90 backdrop-blur-md border-b border-[#111111]/5">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#D4A02F] rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#111111]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              RentScore
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className={`text-sm font-medium transition-colors ${pathname === l.href ? 'text-[#D4A02F]' : 'text-[#6F6A63] hover:text-[#111111]'}`}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link to={dashboardLink} className="text-sm font-medium text-[#6F6A63] hover:text-[#111111] transition-colors">
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="text-sm font-medium text-[#6F6A63] hover:text-[#111111] transition-colors">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/auth" className="text-sm font-medium text-[#6F6A63] hover:text-[#111111] transition-colors">
                  Sign in
                </Link>
                <Link to="/auth" className="btn-accent text-sm">Get started</Link>
              </>
            )}
          </div>

          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F2EE] border-t border-[#111111]/5 px-4 py-4">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-left text-sm font-medium text-[#6F6A63]"
                onClick={() => setMobileOpen(false)}>
                {l.label}
              </a>
            ))}
            {user ? (
              <button onClick={() => { handleLogout(); setMobileOpen(false) }}
                className="text-left text-sm font-medium text-[#6F6A63]">
                Sign out ({user.name})
              </button>
            ) : (
              <Link to="/auth" className="btn-accent text-sm text-center" onClick={() => setMobileOpen(false)}>
                Get started
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
