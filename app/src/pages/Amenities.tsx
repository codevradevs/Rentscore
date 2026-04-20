import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const amenities = [
  { name: 'Gym', img: '/images/amenities_gym.jpg', desc: 'Fully equipped fitness centres for an active lifestyle.' },
  { name: 'Swimming Pool', img: '/images/amenities_pool.jpg', desc: 'Relax and unwind in a clean, maintained pool.' },
  { name: 'Parking', img: '/images/amenities_parking.jpg', desc: 'Secure, covered parking for residents and guests.' },
  { name: 'WiFi', img: '/images/amenities_wifi.jpg', desc: 'High-speed internet included in select properties.' },
  { name: 'Security', img: '/images/amenities_security.jpg', desc: '24/7 guards, CCTV, and controlled access gates.' },
  { name: 'Water Supply', img: '/images/amenities_water.jpg', desc: 'Reliable water supply with backup storage tanks.' },
  { name: 'Laundry', img: '/images/amenities_laundry.jpg', desc: 'On-site laundry facilities for your convenience.' },
  { name: 'Lobby', img: '/images/amenities_lobby.jpg', desc: 'Welcoming, well-maintained communal entrance areas.' },
  { name: 'Rooftop', img: '/images/amenities_rooftop.jpg', desc: 'Stunning rooftop spaces with city views.' },
  { name: 'Solar Power', img: '/images/amenities_solar.jpg', desc: 'Eco-friendly solar panels for reduced electricity costs.' },
  { name: 'Generator', img: '/images/amenities_generator.jpg', desc: 'Backup generator ensures zero power interruptions.' },
  { name: 'Playground', img: '/images/amenities_playground.jpg', desc: 'Safe, fun outdoor play areas for children.' },
]

export default function Amenities() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />

      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="micro-label mb-4 block">What's included</span>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#111111] leading-tight mb-6">
                Amenities that matter
              </h1>
              <p className="text-[#6F6A63] text-lg leading-relaxed mb-8">
                Every verified listing on RentScore clearly shows what's included. Browse the amenities available across our properties — no surprises, no hidden extras.
              </p>
              <Link to="/marketplace" className="btn-accent">Browse listings</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-[28px] overflow-hidden h-48 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/amenities_lobby.jpg" alt="Lobby" className="w-full h-full object-cover img-editorial" />
              </div>
              <div className="relative rounded-[28px] overflow-hidden h-48 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/amenities_rooftop.jpg" alt="Rooftop" className="w-full h-full object-cover img-editorial" />
              </div>
              <div className="relative rounded-[28px] overflow-hidden h-48 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/amenities_pool.jpg" alt="Pool" className="w-full h-full object-cover img-editorial" />
              </div>
              <div className="relative rounded-[28px] overflow-hidden h-48 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/amenities_gym.jpg" alt="Gym" className="w-full h-full object-cover img-editorial" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="micro-label mb-4 block">All Amenities</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Everything on offer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {amenities.map((a) => (
              <div key={a.name} className="bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.08)] card-hover amenity-grid">
                <div className="h-48 overflow-hidden">
                  <img src={a.img} alt={a.name} className="w-full h-full object-cover img-editorial" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#111111] mb-1">{a.name}</h3>
                  <p className="text-xs text-[#6F6A63] leading-relaxed">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 pb-20">
        <div className="max-w-4xl mx-auto bg-[#111111] rounded-[28px] p-12 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Find a home with the amenities you need</h2>
          <p className="text-[#B9B3AA] mb-8 max-w-md mx-auto">Filter by amenity in our marketplace and find verified listings that match your lifestyle.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/marketplace" className="btn-accent">Browse marketplace</Link>
            <Link to="/about" className="px-6 py-3 rounded-full text-sm font-medium border border-white/20 text-white hover:bg-white/10 transition-colors flex items-center gap-1 justify-center">
              Learn about us <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
