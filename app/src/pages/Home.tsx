import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, Star, CheckCircle, ChevronRight, FileCheck, BadgeCheck, ThumbsUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { propertiesApi, reviewsApi } from '../lib/api'

gsap.registerPlugin(ScrollTrigger)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyObj = any

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const howItWorksRef = useRef<HTMLDivElement>(null)
  const scoreRef = useRef<HTMLDivElement>(null)
  const testimonialsRef = useRef<HTMLDivElement>(null)

  const [featured, setFeatured] = useState<AnyObj[]>([])
  const [testimonials, setTestimonials] = useState<AnyObj[]>([])

  useEffect(() => {
    propertiesApi.getAll({ limit: '3', sort: '' })
      .then((data) => setFeatured(data.properties))
      .catch(console.error)

    reviewsApi.getTestimonials()
      .then(setTestimonials)
      .catch(() => {
        setTestimonials([
          { _id: '1', name: 'Amina O.', role: 'Tenant, Nairobi', quote: 'For the first time, I felt like the landlord actually read my application. My RentScore gave me credibility I never had before.', image: '/images/testimonial_01_portrait.jpg', rating: 5 },
          { _id: '2', name: 'James K.', role: 'Landlord, Kisumu', quote: 'We cut bad-fit inquiries by more than half after asking for a RentScore. The quality of tenants has improved dramatically.', image: '/images/testimonial_02_portrait.jpg', rating: 5 },
          { _id: '3', name: 'Sarah M.', role: 'Tenant, Mombasa', quote: 'Finding a verified home was so easy. I knew exactly what I was getting into, and the landlord was professional throughout.', image: '/images/testimonial_03.jpg', rating: 5 },
          { _id: '4', name: 'Brian N.', role: 'Tenant, Nairobi', quote: 'The score system is transparent and fair. I improved my score in 3 months just by paying on time.', image: '/images/testimonial_04.jpg', rating: 5 },
        ])
      })
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ delay: 0.1 })
      heroTl
        .from('.hero-left-card', { x: '-8vw', opacity: 0, duration: 0.9, ease: 'power3.out' })
        .from('.hero-right-top', { x: '8vw', opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.7')
        .from('.hero-right-bottom', { y: '6vh', opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
    }, heroRef)

    const animateSection = (ref: React.RefObject<HTMLDivElement | null>, selector: string) => {
      if (!ref.current) return
      const els = ref.current.querySelectorAll(selector)
      if (!els.length) return
      gsap.from(els, {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      })
    }

    const timer = setTimeout(() => {
      animateSection(howItWorksRef, '.step-card')
      animateSection(scoreRef, '.score-animate')
      animateSection(testimonialsRef, '.testimonial-card')
    }, 100)

    return () => {
      clearTimeout(timer)
      ctx.revert()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#F4F2EE]">
      <div className="grain-overlay" />

      {/* Hero */}
      <section ref={heroRef} className="pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8 xl:px-12 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 min-h-[calc(100vh-6rem)]">
          <div className="hero-left-card relative rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)] h-[45vw] min-h-[280px] lg:h-auto">
            <img src="/images/hero_living_room.jpg" alt="Modern living room" className="w-full h-full object-cover img-editorial" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 to-transparent" />
          </div>
          <div className="flex flex-col gap-4 lg:gap-6">
            <div className="hero-right-top relative rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)] h-[35vw] min-h-[200px] lg:flex-1 lg:h-0">
              <img src="/images/hero_bedroom.jpg" alt="Cozy bedroom" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/20 to-transparent" />
            </div>
            <div className="hero-right-bottom bg-white rounded-[28px] p-6 lg:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.10)] flex flex-col justify-between lg:flex-1">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="micro-label">Tenant Scoring + Verification</span>
                  <div className="w-12 h-0.5 bg-[#D4A02F]" />
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#111111] leading-[0.95] mb-4">
                  Rent with confidence.
                </h1>
                <p className="text-[#6F6A63] text-sm lg:text-base max-w-md">
                  A trust layer for Kenyan rentals — verified landlords, scored tenants, and a marketplace built on transparency.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6">
                <Link to="/auth" className="btn-accent">Check my score</Link>
                <Link to="/marketplace" className="text-sm font-medium text-[#6F6A63] hover:text-[#111111] flex items-center gap-1 transition-colors">
                  Browse listings <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-12">
        <div className="max-w-5xl mx-auto bg-white rounded-[28px] shadow-[0_18px_50px_rgba(0,0,0,0.08)] p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '5,200+', label: 'Verified Landlords' },
              { value: '18,400+', label: 'Tenants Scored' },
              { value: '3,100+', label: 'Active Listings' },
              { value: '94%', label: 'Satisfaction Rate' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold text-[#D4A02F]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{s.value}</p>
                <p className="text-sm text-[#6F6A63] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" ref={howItWorksRef} className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <span className="micro-label mb-4 block">The Process</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Three steps to trust</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { num: '1', label: 'Step 01', title: 'Verify', desc: 'Confirm your ID, income, and rental history with our secure verification system.', img: '/images/step_verify.jpg' },
              { num: '2', label: 'Step 02', title: 'Score', desc: 'Get a dynamic score landlords can trust, based on your rental behavior.', img: '/images/step_score.jpg' },
              { num: '3', label: 'Step 03', title: 'Rent', desc: 'Apply to verified listings with one tap and get approved faster.', img: '/images/step_rent.jpg' },
            ].map((step) => (
              <div key={step.num} className="step-card bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)] card-hover">
                <div className="h-48 lg:h-56 overflow-hidden">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover img-editorial" />
                </div>
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 bg-[#D4A02F] text-white rounded-full flex items-center justify-center text-sm font-bold">{step.num}</span>
                    <span className="micro-label">{step.label}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#111111] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#6F6A63]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Score Dashboard preview */}
      <section ref={scoreRef} className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="score-animate max-w-5xl mx-auto bg-white rounded-[28px] shadow-[0_18px_50px_rgba(0,0,0,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 lg:h-auto">
              <img src="/images/score_room.jpg" alt="Modern room" className="w-full h-full object-cover img-editorial" />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-2">Your RentScore</h2>
              <p className="text-[#6F6A63] text-sm mb-8">Based on payment history, income stability, and verified reviews.</p>
              <div className="flex items-center gap-8 mb-8">
                <div className="relative w-32 h-32 lg:w-40 lg:h-40">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="50%" cy="50%" r="42%" fill="none" stroke="#E5E5E5" strokeWidth="8" />
                    <circle cx="50%" cy="50%" r="42%" fill="none" stroke="#D4A02F" strokeWidth="8" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="52" className="score-ring" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl lg:text-4xl font-bold text-[#111111]">742</span>
                    <span className="text-xs text-[#6F6A63]">/ 850</span>
                  </div>
                </div>
                <div>
                  <Badge className="bg-green-100 text-green-700 mb-2">Reliable Tenant</Badge>
                  <p className="text-sm text-[#6F6A63]">Top 15% of renters</p>
                </div>
              </div>
              <div className="space-y-3 mb-8">
                {['On-time payments: 94%', 'Verified income & ID', '2 landlord reviews'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#D4A02F]" />
                    <span className="text-sm text-[#111111]">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/auth" className="btn-accent self-start">View my dashboard</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tenant Profile */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto bg-white rounded-[28px] shadow-[0_18px_50px_rgba(0,0,0,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-64 lg:h-auto">
              <img src="/images/profile_room.jpg" alt="Studio apartment" className="w-full h-full object-cover img-editorial" />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <h2 className="text-2xl lg:text-4xl font-bold text-[#111111] mb-4">Your housing CV</h2>
              <p className="text-[#6F6A63] text-sm lg:text-base mb-8">
                A complete rental history — payments, reviews, and verified documents — so you're pre-qualified before you inquire.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { icon: FileCheck, title: 'Past leases & durations', desc: 'Track your complete rental history' },
                  { icon: ThumbsUp, title: 'Landlord reviews', desc: 'Build reputation with positive feedback' },
                  { icon: BadgeCheck, title: 'Income & ID verification', desc: 'Verified credentials that landlords trust' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-4 bg-[#F4F2EE] rounded-xl">
                    <Icon className="w-6 h-6 text-[#D4A02F] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-[#111111] text-sm">{title}</h4>
                      <p className="text-xs text-[#6F6A63]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/auth" className="btn-accent self-start">Create my profile</Link>
            </div>
          </div>
        </div>
      </section>

      {/* For Landlords */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="flex flex-col justify-center bg-[#111111] rounded-[28px] p-8 lg:p-12 text-white">
              <span className="micro-label text-[#D4A02F] mb-4 block">For Landlords</span>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Find tenants you can trust</h2>
              <p className="text-[#B9B3AA] text-sm lg:text-base mb-8">
                Stop guessing. Every applicant on RentScore comes with a verified score, rental history, and identity check — so you spend less time screening and more time earning.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'See tenant RentScore before you respond',
                  'Verified income and ID on every profile',
                  'Reduce bad-fit inquiries by over 50%',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#D4A02F] flex-shrink-0" />
                    <span className="text-sm text-[#B9B3AA]">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/auth" className="btn-accent self-start">List your property</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-[28px] overflow-hidden h-64 lg:h-auto shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/landlord_laptop.jpg" alt="Landlord managing listings" className="w-full h-full object-cover img-editorial" />
              </div>
              <div className="relative rounded-[28px] overflow-hidden h-64 lg:h-auto shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/lifestyle_work.jpg" alt="Modern work lifestyle" className="w-full h-full object-cover img-editorial" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured listings from API */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="micro-label mb-4 block">Featured</span>
              <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Top verified homes</h2>
            </div>
            <Link to="/marketplace" className="text-sm font-medium text-[#D4A02F] hover:text-[#B88A28] flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.length === 0
              ? [...Array(3)].map((_, i) => (
                  <div key={i} className="bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
                    <div className="skeleton h-52" />
                    <div className="p-6 space-y-3">
                      <div className="skeleton h-4 rounded-full w-3/4" />
                      <div className="skeleton h-3 rounded-full w-1/2" />
                    </div>
                  </div>
                ))
              : featured.map((p: AnyObj) => (
                  <Link to="/marketplace" key={p._id} className="property-card bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)] card-hover block">
                    <div className="relative h-52 overflow-hidden">
                      <img src={p.images[0]?.url} alt={p.title} className="w-full h-full object-cover img-editorial transition-transform duration-500 hover:scale-105" />
                      <div className="absolute top-4 left-4">
                        {p.verified && (
                          <Badge className="bg-[#D4A02F] text-white flex items-center gap-1">
                            <Shield className="w-3 h-3" /> Verified
                          </Badge>
                        )}
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <Badge className="bg-white/90 text-[#111111]">Ksh {p.price?.toLocaleString()}/mo</Badge>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-[#111111] mb-1">{p.title}</h3>
                      <p className="text-sm text-[#6F6A63] mb-3">{p.location?.area}, {p.location?.county}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-[#111111]/5">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-[#D4A02F] fill-[#D4A02F]" />
                          <span className="text-sm font-medium">{p.landlordScore}</span>
                          <span className="text-xs text-[#6F6A63]">Landlord score</span>
                        </div>
                        <span className="text-xs text-[#6F6A63]">{p.type}</span>
                      </div>
                    </div>
                  </Link>
                ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="micro-label mb-4 block">Success Stories</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Real people, real results</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-96 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <img src="/images/featured_success.jpg" alt="Featured success story" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 to-transparent flex items-end p-8">
                <div>
                  <p className="text-white font-bold text-xl mb-1">Approved in 24 hours</p>
                  <p className="text-white/70 text-sm">Tenant scored 780 — landlord approved same day</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-96 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <img src="/images/success_couple.jpg" alt="Happy tenants" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 to-transparent flex items-end p-8">
                <div>
                  <p className="text-white font-bold text-xl mb-1">Found their perfect home</p>
                  <p className="text-white/70 text-sm">Verified listing, trusted landlord, zero surprises</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verification section */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="lg:col-span-3 grid grid-cols-2 gap-4 h-64 lg:h-[500px]">
              <div className="relative rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/safety_meeting.jpg" alt="Verification" className="w-full h-full object-cover img-editorial" />
              </div>
              <div className="relative rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img src="/images/trust_meeting.jpg" alt="Trust" className="w-full h-full object-cover img-editorial" />
              </div>
            </div>
            <div className="lg:col-span-2 bg-white rounded-[28px] p-8 lg:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.10)] flex flex-col justify-center">
              <h2 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-4">Know who you're renting from</h2>
              <p className="text-[#6F6A63] text-sm mb-8">We verify landlord identity, ownership, and complaint history — so you're not guessing.</p>
              <div className="space-y-3 mb-8">
                {['ID verified', 'Ownership confirmed', 'No outstanding complaints'].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="text-sm font-medium text-[#D4A02F] hover:text-[#B88A28] flex items-center gap-1">
                See verification standards <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <span className="micro-label mb-4 block">Testimonials</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">What renters say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {testimonials.map((t: AnyObj) => (
              <div key={t._id} className="testimonial-card bg-white rounded-[28px] p-6 lg:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <div className="flex items-start gap-4 mb-6">
                  <img src={t.image} alt={t.name} className="w-16 h-16 rounded-2xl object-cover" />
                  <div>
                    <h4 className="font-bold text-[#111111]">{t.name}</h4>
                    <p className="text-sm text-[#6F6A63]">{t.role}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#D4A02F] fill-[#D4A02F]" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-[#111111] text-lg leading-relaxed">"{t.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-4xl mx-auto bg-[#111111] rounded-[28px] p-12 lg:p-16 text-center text-white">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Ready to rent smarter?</h2>
          <p className="text-[#B9B3AA] mb-8 max-w-md mx-auto">Get early access to verified listings and start building your RentScore today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth" className="btn-accent">Get started free</Link>
            <Link to="/marketplace" className="px-6 py-3 rounded-full text-sm font-medium border border-white/20 text-white hover:bg-white/10 transition-colors">
              Browse listings
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
