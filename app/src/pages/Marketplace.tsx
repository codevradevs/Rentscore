import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, Star, MapPin, MessageCircle, Eye, ChevronLeft, ChevronRight, Search, SlidersHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { propertiesApi, reviewsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

const TYPES = ['All', 'Bedsitter', 'Studio', '1 Bedroom', '2 Bedroom', '3 Bedroom', '4 Bedroom']
const SORT_OPTIONS = [
  { label: 'Default', value: '' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Landlord Score', value: 'score' },
]

const amenityIcons: Record<string, string> = {
  WiFi: '📶', Parking: '🚗', Security: '🔒', Water: '💧',
  Garden: '🌿', Gym: '🏋️', Pool: '🏊', Rooftop: '🏙️',
  Solar: '☀️', 'Water Tank': '🪣', Laundry: '👕', Generator: '⚡',
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PropertyModal({ property }: { property: any }) {
  const [activeImg, setActiveImg] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [requested, setRequested] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleViewing = async () => {
    if (!user) { navigate('/auth'); return }
    setSubmitting(true)
    try {
      await reviewsApi.requestViewing({ propertyId: property._id, message: 'I would like to schedule a viewing.' })
      setRequested(true)
    } catch (e) {
      console.error(e)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
      <div className="relative h-72 lg:h-96 overflow-hidden rounded-t-2xl">
        <img src={property.images[activeImg]?.url} alt={property.images[activeImg]?.tag} className="w-full h-full object-cover" />
        <button onClick={() => setActiveImg((p) => (p === 0 ? property.images.length - 1 : p - 1))}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={() => setActiveImg((p) => (p === property.images.length - 1 ? 0 : p + 1))}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
          <ChevronRight className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {property.images.map((_: unknown, i: number) => (
            <button key={i} onClick={() => setActiveImg(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === activeImg ? 'bg-white w-4' : 'bg-white/50'}`} />
          ))}
        </div>
        {property.verified && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-[#D4A02F] text-white flex items-center gap-1"><Shield className="w-3 h-3" /> Verified</Badge>
          </div>
        )}
      </div>

      <div className="flex gap-2 px-6 pt-4 overflow-x-auto pb-2">
        {property.images.map((img: { url: string; tag: string }, i: number) => (
          <button key={i} onClick={() => setActiveImg(i)}
            className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === activeImg ? 'border-[#D4A02F]' : 'border-transparent'}`}>
            <img src={img.url} alt={img.tag} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#111111]">{property.title}</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-2 mt-2 mb-4">
          <MapPin className="w-4 h-4 text-[#6F6A63]" />
          <span className="text-sm text-[#6F6A63]">{property.location?.area}, {property.location?.county}</span>
          <span className="text-xs px-2 py-0.5 bg-[#F4F2EE] rounded-full text-[#6F6A63] ml-2">{property.type}</span>
        </div>
        <p className="text-[#6F6A63] text-sm leading-relaxed mb-6">{property.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#F4F2EE] rounded-2xl p-4">
            <p className="text-xs text-[#6F6A63] mb-1">Monthly Rent</p>
            <p className="text-2xl font-bold text-[#D4A02F]">Ksh {property.price?.toLocaleString()}</p>
          </div>
          <div className="bg-[#F4F2EE] rounded-2xl p-4">
            <p className="text-xs text-[#6F6A63] mb-1">Deposit</p>
            <p className="text-2xl font-bold text-[#111111]">Ksh {property.deposit?.toLocaleString()}</p>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-semibold text-[#111111] mb-3">Amenities</p>
          <div className="flex flex-wrap gap-2">
            {property.amenities?.map((a: string) => (
              <span key={a} className="flex items-center gap-1.5 text-sm px-3 py-1.5 bg-[#F4F2EE] rounded-full text-[#111111]">
                <span>{amenityIcons[a] ?? '✓'}</span> {a}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-[#F4F2EE] rounded-2xl mb-6">
          <div className="w-10 h-10 bg-[#D4A02F] rounded-full flex items-center justify-center text-white font-bold text-sm">
            {property.landlordId?.name?.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#111111]">{property.landlordId?.name}</p>
            <p className="text-xs text-[#6F6A63]">Verified Landlord</p>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-[#D4A02F] fill-[#D4A02F]" />
            <span className="text-sm font-bold text-[#111111]">{property.landlordScore}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleViewing}
            disabled={submitting || requested}
            className="flex-1 bg-[#D4A02F] hover:bg-[#B88A28] text-white rounded-full disabled:opacity-60"
          >
            <Eye className="w-4 h-4 mr-2" />
            {requested ? 'Viewing Requested ✓' : submitting ? 'Sending...' : 'Request Viewing'}
          </Button>
          <Button
            variant="outline"
            className="flex-1 rounded-full border-[#111111]/10"
            onClick={() => { if (!user) { navigate('/auth'); return } setShowContact(true) }}
          >
            <MessageCircle className="w-4 h-4 mr-2" /> Contact Landlord
          </Button>
        </div>

        {showContact && (
          <div className="mt-4 p-4 bg-[#F4F2EE] rounded-2xl space-y-2">
            <p className="text-xs font-semibold text-[#6F6A63] uppercase tracking-wider">Landlord Contact</p>
            <p className="text-sm font-bold text-[#111111]">{property.landlordId?.name}</p>
            {property.landlordId?.phone && (
              <a href={`tel:${property.landlordId.phone}`} className="flex items-center gap-2 text-sm text-[#D4A02F] font-medium hover:text-[#B88A28]">
                📞 {property.landlordId.phone}
              </a>
            )}
            {property.landlordId?.email && (
              <a href={`mailto:${property.landlordId.email}`} className="flex items-center gap-2 text-sm text-[#D4A02F] font-medium hover:text-[#B88A28]">
                ✉️ {property.landlordId.email}
              </a>
            )}
          </div>
        )}
      </div>
    </DialogContent>
  )
}

export default function Marketplace() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [properties, setProperties] = useState<unknown[]>([])
  const [total, setTotal] = useState(0)
  const [fetching, setFetching] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const [sort, setSort] = useState('')
  const [search, setSearch] = useState('')
  const [priceMax, setPriceMax] = useState(200000)
  const [showFilters, setShowFilters] = useState(false)

  const fetchProperties = useCallback(async () => {
    setFetching(true)
    try {
      const params: Record<string, string> = {}
      if (activeFilter !== 'All') params.type = activeFilter
      if (search) params.search = search
      if (priceMax < 200000) params.maxPrice = String(priceMax)
      if (sort) params.sort = sort
      const data = await propertiesApi.getAll(params)
      setProperties(data.properties)
      setTotal(data.total)
    } catch (e) {
      console.error(e)
    } finally {
      setFetching(false)
    }
  }, [activeFilter, search, priceMax, sort])

  useEffect(() => { fetchProperties() }, [fetchProperties])

  useEffect(() => {
    if (!fetching && gridRef.current) {
      gsap.from(gridRef.current.querySelectorAll('.property-card'), {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out',
      })
    }
  }, [fetching])

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />

      <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          <span className="micro-label mb-4 block">Marketplace</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl lg:text-5xl font-bold text-[#111111]">Browse verified homes</h1>
              <p className="text-[#6F6A63] mt-2">{total} properties available across Nairobi.</p>
            </div>
            <div className="flex gap-3">
              <div className="relative flex-1 lg:w-72">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F6A63]" />
                <input
                  type="text"
                  placeholder="Search by name or area..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white rounded-full text-sm border border-[#111111]/10 focus:border-[#D4A02F] outline-none transition-colors"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-3 rounded-full text-sm font-medium border transition-all ${showFilters ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white text-[#6F6A63] border-[#111111]/10'}`}
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 bg-white rounded-[20px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#6F6A63] uppercase tracking-wider mb-3">
                    Max Price: Ksh {priceMax.toLocaleString()}
                  </p>
                  <input type="range" min={10000} max={200000} step={5000} value={priceMax}
                    onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-[#D4A02F]" />
                  <div className="flex justify-between text-xs text-[#6F6A63] mt-1">
                    <span>Ksh 10,000</span><span>Ksh 200,000</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#6F6A63] uppercase tracking-wider mb-3">Sort By</p>
                  <div className="flex flex-wrap gap-2">
                    {SORT_OPTIONS.map((s) => (
                      <button key={s.value} onClick={() => setSort(s.value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sort === s.value ? 'bg-[#111111] text-white' : 'bg-[#F4F2EE] text-[#6F6A63] hover:bg-[#111111]/10'}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mt-6">
            {TYPES.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === f ? 'bg-[#D4A02F] text-white' : 'bg-white text-[#6F6A63] hover:bg-[#111111]/5'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 xl:px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          {fetching ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
                  <div className="skeleton h-52" />
                  <div className="p-6 space-y-3">
                    <div className="skeleton h-4 rounded-full w-3/4" />
                    <div className="skeleton h-3 rounded-full w-1/2" />
                    <div className="skeleton h-3 rounded-full w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-4xl mb-4">🏠</p>
              <p className="text-xl font-bold text-[#111111] mb-2">No properties found</p>
              <p className="text-[#6F6A63] text-sm">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {(properties as any[]).map((property) => (
                <Dialog key={property._id}>
                  <DialogTrigger asChild>
                    <div className="property-card bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)] card-hover cursor-pointer">
                      <div className="relative h-52 overflow-hidden">
                        <img src={property.images[0]?.url} alt={property.title}
                          className="w-full h-full object-cover img-editorial transition-transform duration-500 hover:scale-105" />
                        <div className="absolute top-4 left-4">
                          {property.verified && (
                            <Badge className="bg-[#D4A02F] text-white flex items-center gap-1">
                              <Shield className="w-3 h-3" /> Verified
                            </Badge>
                          )}
                        </div>
                        <div className="absolute bottom-4 right-4">
                          <Badge className="bg-white/90 text-[#111111]">Ksh {property.price?.toLocaleString()}/mo</Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-bold text-[#111111] mb-1">{property.title}</h3>
                        <div className="flex items-center gap-1 text-sm text-[#6F6A63] mb-3">
                          <MapPin className="w-4 h-4" /> {property.location?.area}, {property.location?.county}
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {property.amenities?.slice(0, 3).map((a: string) => (
                            <span key={a} className="text-xs px-2 py-1 bg-[#F4F2EE] rounded-full text-[#6F6A63] flex items-center gap-1">
                              <span>{amenityIcons[a] ?? '✓'}</span> {a}
                            </span>
                          ))}
                          {property.amenities?.length > 3 && (
                            <span className="text-xs px-2 py-1 bg-[#F4F2EE] rounded-full text-[#6F6A63]">+{property.amenities.length - 3} more</span>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-[#111111]/5">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-[#D4A02F] fill-[#D4A02F]" />
                            <span className="text-sm font-medium">{property.landlordScore}</span>
                            <span className="text-xs text-[#6F6A63]">Landlord score</span>
                          </div>
                          <span className="text-xs text-[#6F6A63]">{property.type}</span>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <PropertyModal property={property} />
                </Dialog>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
