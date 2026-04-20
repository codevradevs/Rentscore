import { Shield, Star, Users, TrendingUp, CheckCircle, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const team = [
  { name: 'Amara Osei', role: 'CEO & Co-founder', img: '/images/about_team.jpg' },
  { name: 'David Kamau', role: 'CTO & Co-founder', img: '/images/about_hero.jpg' },
  { name: 'Grace Njeri', role: 'Head of Operations', img: '/images/about_culture.jpg' },
]

const values = [
  { icon: Shield, title: 'Trust First', desc: 'Every feature we build starts with one question: does this make renting safer for everyone?' },
  { icon: Star, title: 'Transparency', desc: 'Scores are explainable. Verifications are clear. No black boxes — tenants and landlords always know why.' },
  { icon: Users, title: 'Community', desc: 'We build for Kenyan renters and landlords. Local context, local solutions, local impact.' },
  { icon: TrendingUp, title: 'Growth', desc: 'We help tenants build a rental reputation that opens doors — literally and figuratively.' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="micro-label mb-4 block">About RentScore</span>
              <h1 className="text-4xl lg:text-6xl font-bold text-[#111111] leading-tight mb-6">
                Building trust in Kenya's rental market
              </h1>
              <p className="text-[#6F6A63] text-lg leading-relaxed mb-8">
                RentScore was born from a simple frustration: renting in Kenya is broken. Tenants can't prove their reliability. Landlords can't verify who they're letting in. We're fixing that — one verified rental at a time.
              </p>
              <div className="flex gap-4">
                <Link to="/marketplace" className="btn-accent">Browse listings</Link>
                <Link to="/contact" className="px-6 py-3 rounded-full text-sm font-medium border border-[#111111]/10 text-[#111111] hover:bg-[#111111]/5 transition-colors">
                  Contact us
                </Link>
              </div>
            </div>
            <div className="relative rounded-[28px] overflow-hidden h-80 lg:h-[500px] shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
              <img src="/images/about_hero.jpg" alt="About RentScore" className="w-full h-full object-cover img-editorial" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-96 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
              <img src="/images/business_meeting.jpg" alt="Our mission" className="w-full h-full object-cover img-editorial" />
            </div>
            <div>
              <span className="micro-label mb-4 block">Our Mission</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#111111] mb-6">
                The credit bureau of housing in Kenya
              </h2>
              <p className="text-[#6F6A63] leading-relaxed mb-6">
                We're building the infrastructure layer that Kenya's rental market has always needed. A system where good tenants are rewarded, honest landlords are recognized, and bad actors are filtered out.
              </p>
              <div className="space-y-3">
                {[
                  'Tenant scoring based on real rental behavior',
                  'Landlord verification tied to property ownership',
                  'A marketplace where trust is the default',
                  'Data-driven matching for better outcomes',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#D4A02F] flex-shrink-0" />
                    <span className="text-sm text-[#111111]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="micro-label mb-4 block">What we stand for</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Our values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)] card-hover">
                <div className="w-12 h-12 bg-[#D4A02F]/10 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-[#D4A02F]" />
                </div>
                <h3 className="font-bold text-[#111111] mb-3">{title}</h3>
                <p className="text-sm text-[#6F6A63] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="micro-label mb-4 block">Why It Works</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Built on real trust</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-[420px] shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <img src="/images/trust_meeting.jpg" alt="Trust in action" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent flex items-end p-8">
                <div>
                  <p className="text-white font-bold text-xl mb-1">Verified every step</p>
                  <p className="text-white/70 text-sm">Identity, ownership, and history — all confirmed</p>
                </div>
              </div>
            </div>
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-[420px] shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <img src="/images/success_couple.jpg" alt="Happy tenants" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent flex items-end p-8">
                <div>
                  <p className="text-white font-bold text-xl mb-1">Tenants who succeed</p>
                  <p className="text-white/70 text-sm">A good score opens doors that were once closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats with featured_success image */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden rounded-[28px] shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
            <div className="relative h-64 lg:h-auto">
              <img src="/images/featured_success.jpg" alt="RentScore success" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111111]/20" />
            </div>
            <div className="bg-[#111111] p-10 lg:p-12 text-white flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-8">RentScore by the numbers</h2>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '5,200+', label: 'Verified Landlords' },
                  { value: '18,400+', label: 'Tenants Scored' },
                  { value: '3,100+', label: 'Active Listings' },
                  { value: '94%', label: 'Satisfaction Rate' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-bold text-[#D4A02F]">{s.value}</p>
                    <p className="text-sm text-[#B9B3AA] mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle banner */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto relative rounded-[28px] overflow-hidden h-72 lg:h-96 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
          <img src="/images/lifestyle_work.jpg" alt="Modern lifestyle" className="w-full h-full object-cover img-editorial" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/75 to-transparent flex items-center">
            <div className="px-10 lg:px-16 max-w-lg">
              <span className="micro-label text-[#D4A02F] mb-3 block">The RentScore Life</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Renting should fit your life</h2>
              <p className="text-white/70 text-sm mb-6">
                We believe where you live shapes how you live. That's why we're building a platform that makes finding the right home as easy as it should be.
              </p>
              <Link to="/marketplace" className="btn-accent">Explore listings</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Safety section */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="bg-white rounded-[28px] p-8 lg:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
              <span className="micro-label mb-4 block">Safety First</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-4">Every listing is screened</h2>
              <p className="text-[#6F6A63] text-sm leading-relaxed mb-6">
                We don't just list properties — we verify them. Every landlord goes through identity checks, ownership confirmation, and complaint history review before their listing goes live.
              </p>
              <div className="space-y-3 mb-6">
                {['No ghost listings', 'Verified ownership documents', 'Complaint history reviewed'].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm font-medium text-green-800">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="text-sm font-medium text-[#D4A02F] hover:text-[#B88A28] flex items-center gap-1">
                Learn more <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative rounded-[28px] overflow-hidden h-72 lg:h-96 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
              <img src="/images/safety_meeting.jpg" alt="Safety and verification" className="w-full h-full object-cover img-editorial" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="micro-label mb-4 block">The people</span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#111111]">Meet the team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-[28px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.08)] card-hover">
                <div className="h-64 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover img-editorial" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-[#111111]">{member.name}</h3>
                  <p className="text-sm text-[#6F6A63]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative rounded-[28px] overflow-hidden h-72 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
              <img src="/images/about_culture.jpg" alt="Our culture" className="w-full h-full object-cover img-editorial" />
            </div>
            <div className="bg-white rounded-[28px] p-8 lg:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
              <span className="micro-label mb-4 block">Culture</span>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-4">Built by people who rent</h2>
              <p className="text-[#6F6A63] text-sm leading-relaxed mb-6">
                Our team has lived the frustration of renting in Nairobi. We've been ghosted by landlords, lost deposits unfairly, and struggled to prove our reliability. That's why we build with empathy — every feature solves a real problem we've faced ourselves.
              </p>
              <Link to="/contact" className="text-sm font-medium text-[#D4A02F] hover:text-[#B88A28] flex items-center gap-1">
                Get in touch <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
