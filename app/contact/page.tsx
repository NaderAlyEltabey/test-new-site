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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-gradient-to-br from-[#061536] via-background to-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-5xl font-bold gold-text">Get in Touch</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="rounded-2xl glass p-8 hover-lift">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
                <Mail className="h-7 w-7 gold-text" />
              </div>
              <h3 className="mb-3 text-lg font-bold gold-text">Email</h3>
              <p className="text-muted-foreground mb-2">support@hadafpro.com</p>
              <p className="text-muted-foreground">partnerships@hadafpro.com</p>
            </div>
            <div className="rounded-2xl glass p-8 hover-lift">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
                <Phone className="h-7 w-7 gold-text" />
              </div>
              <h3 className="mb-3 text-lg font-bold gold-text">Phone</h3>
              <p className="text-muted-foreground mb-1">+1 (555) 123-4567</p>
              <p className="text-sm text-muted-foreground/80">Monday - Friday, 9am - 6pm EST</p>
            </div>
            <div className="rounded-2xl glass p-8 hover-lift">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
                <MapPin className="h-7 w-7 gold-text" />
              </div>
              <h3 className="mb-3 text-lg font-bold gold-text">Office</h3>
              <p className="text-muted-foreground mb-1">123 Education Street</p>
              <p className="text-muted-foreground">San Francisco, CA 94105</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-7 rounded-2xl glass p-10">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-primary mb-3">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-border bg-muted px-5 py-3 text-foreground transition-all duration-300 focus:border-primary focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-primary mb-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-border bg-muted px-5 py-3 text-foreground transition-all duration-300 focus:border-primary focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-bold text-primary mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-border bg-muted px-5 py-3 text-foreground transition-all duration-300 focus:border-primary focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-primary mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full rounded-xl border border-border bg-muted px-5 py-3 text-foreground transition-all duration-300 focus:border-primary focus:bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                  placeholder="Your message..."
                />
              </div>
              {submitted && <p className="rounded-xl bg-green-950/30 border border-green-900/50 p-4 text-green-400 font-medium">Thank you! We&apos;ll get back to you soon.</p>}
              <Button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:gold-glow hover:scale-105">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
