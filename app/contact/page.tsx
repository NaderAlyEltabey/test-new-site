'use client'

import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin } from 'lucide-react'
import { FormEvent, useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: Implement actual email sending
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fafaf8] to-white">
      {/* Header */}
      <div className="border-b border-[#e5e0d8] bg-gradient-to-br from-[#001a4d]/5 via-transparent to-[#FFD700]/5 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-5xl font-bold text-[#001a4d]">Get in Touch</h1>
          <p className="max-w-2xl text-lg text-gray-600">
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-[#e5e0d8] p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#001a4d]/10 to-[#FFD700]/10 border border-[#FFD700]/30">
                <Mail className="h-7 w-7 text-[#001a4d]" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-[#001a4d]">Email</h3>
              <p className="text-gray-600 mb-2">support@hadafpro.com</p>
              <p className="text-gray-600">partnerships@hadafpro.com</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#e5e0d8] p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#001a4d]/10 to-[#FFD700]/10 border border-[#FFD700]/30">
                <Phone className="h-7 w-7 text-[#001a4d]" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-[#001a4d]">Phone</h3>
              <p className="text-gray-600 mb-1">+1 (555) 123-4567</p>
              <p className="text-sm text-gray-500">Monday - Friday, 9am - 6pm EST</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#e5e0d8] p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#001a4d]/10 to-[#FFD700]/10 border border-[#FFD700]/30">
                <MapPin className="h-7 w-7 text-[#001a4d]" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-[#001a4d]">Office</h3>
              <p className="text-gray-600 mb-1">123 Education Street</p>
              <p className="text-gray-600">San Francisco, CA 94105</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-7 rounded-2xl border border-[#e5e0d8] bg-white p-10 shadow-sm">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-[#001a4d] mb-3">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#e5e0d8] bg-[#fafaf8] px-5 py-3 text-[#001a4d] transition-all duration-300 focus:border-[#FFD700] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]/30 placeholder:text-gray-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-[#001a4d] mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#e5e0d8] bg-[#fafaf8] px-5 py-3 text-[#001a4d] transition-all duration-300 focus:border-[#FFD700] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]/30 placeholder:text-gray-400"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-[#001a4d] mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-[#e5e0d8] bg-[#fafaf8] px-5 py-3 text-[#001a4d] transition-all duration-300 focus:border-[#FFD700] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]/30 placeholder:text-gray-400"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-[#001a4d] mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full rounded-xl border border-[#e5e0d8] bg-[#fafaf8] px-5 py-3 text-[#001a4d] transition-all duration-300 focus:border-[#FFD700] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]/30 placeholder:text-gray-400"
                  placeholder="Your message..."
                />
              </div>
              {submitted && <p className="rounded-xl bg-green-50 border border-green-200 p-4 text-green-700 font-medium">Thank you! We&apos;ll get back to you soon.</p>}
              <Button type="submit" className="w-full bg-gradient-to-r from-[#001a4d] to-[#0a2654] text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
