import { Mail, Phone, Clock, MapPin, MessageCircle, Shield, Star } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'tenant', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-20 lg:pt-24">
      <div className="grain-overlay" />

      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="max-w-7xl mx-auto text-center">
          <span className="micro-label mb-4 block">Get in touch</span>
          <h1 className="text-4xl lg:text-6xl font-bold text-[#111111] mb-4">We'd love to hear from you</h1>
          <p className="text-[#6F6A63] text-lg max-w-xl mx-auto">
            Whether you're a tenant, landlord, or just curious — reach out and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 pb-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white rounded-[28px] p-8 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
              <h3 className="font-bold text-[#111111] text-xl mb-6">Contact details</h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@rentscore.co.ke' },
                  { icon: Phone, label: 'Phone', value: '+254 700 000 000' },
                  { icon: Clock, label: 'Hours', value: 'Mon–Sat, 8am–6pm EAT' },
                  { icon: MapPin, label: 'Location', value: 'Nairobi, Kenya' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#D4A02F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#D4A02F]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#6F6A63] mb-0.5">{label}</p>
                      <p className="text-sm font-medium text-[#111111]">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] rounded-[28px] p-8 text-white">
              <h3 className="font-bold mb-4">Why RentScore?</h3>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: '5,200+ verified landlords on the platform' },
                  { icon: Star, text: '18,400+ tenants with active RentScores' },
                  { icon: MessageCircle, text: 'Average response time under 2 hours' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-[#D4A02F] flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-[#B9B3AA]">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-[28px] overflow-hidden h-48 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
              <img src="/images/contact_map.jpg" alt="Location" className="w-full h-full object-cover img-editorial" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-white font-semibold text-sm">Nairobi, Kenya</p>
                <p className="text-white/70 text-xs">Serving all major cities</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-[28px] p-8 lg:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.08)]">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#111111] mb-2">Message sent!</h3>
                <p className="text-[#6F6A63]">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-[#111111] text-xl mb-6">Send us a message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Full name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Email address</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Phone number</label>
                      <input
                        type="tel"
                        placeholder="+254 7XX XXX XXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">I am a</label>
                      <select
                        value={form.role}
                        onChange={(e) => setForm({ ...form, role: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors"
                      >
                        <option value="tenant">Tenant</option>
                        <option value="landlord">Landlord</option>
                        <option value="agent">Agent</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#6F6A63] mb-1.5 block">Message</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us how we can help..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F4F2EE] rounded-xl text-sm border border-transparent focus:border-[#D4A02F] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="w-full btn-accent">
                    Send message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Support image */}
      <section className="px-4 sm:px-6 lg:px-8 xl:px-12 pb-20">
        <div className="max-w-6xl mx-auto relative rounded-[28px] overflow-hidden h-64 shadow-[0_18px_50px_rgba(0,0,0,0.12)]">
          <img src="/images/contact_support.jpg" alt="Support team" className="w-full h-full object-cover img-editorial" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/70 to-transparent flex items-center">
            <div className="px-10">
              <p className="text-white text-2xl font-bold mb-2">Real people, real support</p>
              <p className="text-white/70 text-sm max-w-xs">Our team is based in Nairobi and understands the local rental market inside out.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
