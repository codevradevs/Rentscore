import { Link } from 'react-router-dom'
import { Home, Mail, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#D4A02F] rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>RentScore</span>
            </Link>
            <p className="text-[#B9B3AA] text-sm max-w-xs leading-relaxed">
              Kenya's trust-powered rental ecosystem. Verified landlords, scored tenants, transparent rentals.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 text-white">Platform</h4>
            <div className="flex flex-col gap-3">
              <Link to="/marketplace" className="text-sm text-[#6F6A63] hover:text-[#D4A02F] transition-colors">Marketplace</Link>
              <Link to="/tenant-dashboard" className="text-sm text-[#6F6A63] hover:text-[#D4A02F] transition-colors">Tenant Dashboard</Link>
              <Link to="/landlord-dashboard" className="text-sm text-[#6F6A63] hover:text-[#D4A02F] transition-colors">Landlord Dashboard</Link>
              <Link to="/about" className="text-sm text-[#6F6A63] hover:text-[#D4A02F] transition-colors">About</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 text-white">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-[#6F6A63]">
                <Mail className="w-4 h-4" /> hello@rentscore.co.ke
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6F6A63]">
                <Phone className="w-4 h-4" /> +254 700 000 000
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6F6A63]">
                <Clock className="w-4 h-4" /> Mon–Sat, 8am–6pm EAT
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6F6A63] text-sm">© 2024 RentScore. Built for Kenya.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#6F6A63] hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-[#6F6A63] hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
