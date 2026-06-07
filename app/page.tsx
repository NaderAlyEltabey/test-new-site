'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Star, Users, Trophy, Award } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f7f4] via-white to-[#fafaf8]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-[#e5e0d8] bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/hadaf-logo.png"
                alt="Hadaf Pro Academy"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span className="bg-gradient-to-r from-[#001a4d] to-[#0a2654] bg-clip-text text-lg font-bold text-transparent">Hadaf Pro Academy</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <Link href="/training" className="text-sm font-medium text-[#001a4d] transition-all duration-300 hover:text-[#FFD700]">
                Training Programs
              </Link>
              <Link href="/about" className="text-sm font-medium text-[#001a4d] transition-all duration-300 hover:text-[#FFD700]">
                About
              </Link>
              <Link href="/blog" className="text-sm font-medium text-[#001a4d] transition-all duration-300 hover:text-[#FFD700]">
                Blog
              </Link>
              <Link href="/contact" className="text-sm font-medium text-[#001a4d] transition-all duration-300 hover:text-[#FFD700]">
                Contact
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d] transition-all duration-300 hover:bg-[#f0f0f0]">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm" className="bg-gradient-to-r from-[#001a4d] to-[#0a2654] text-white shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-10 h-72 w-72 bg-[#FFD700] opacity-5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 h-80 w-80 bg-[#001a4d] opacity-5 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="text-center">
          <div className="mb-6 inline-flex rounded-full bg-gradient-to-r from-[#FFD700]/10 to-[#001a4d]/10 px-6 py-3 border border-[#FFD700]/30 backdrop-blur-sm">
            <span className="text-sm font-semibold bg-gradient-to-r from-[#001a4d] to-[#FFD700] bg-clip-text text-transparent">⚽ Develop Your Football Excellence</span>
          </div>
          <h1 className="text-balance mx-auto mb-6 max-w-4xl text-6xl font-bold leading-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-[#001a4d] via-[#0a2654] to-[#001a4d] bg-clip-text text-transparent">
              Master Your Football Skills
            </span>
            <br />
            <span className="text-[#FFD700]">With Elite Coaching</span>
          </h1>
          <p className="text-balance mx-auto mb-10 max-w-2xl text-lg text-gray-600 leading-relaxed">
            Train with world-class football coaches and develop advanced techniques, tactics, and game intelligence. Take your football career to the next level.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/training">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-[#001a4d] to-[#0a2654] text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105">
                Explore Training Programs
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="outline" size="lg" className="border-2 border-[#001a4d] text-[#001a4d] transition-all duration-300 hover:bg-[#001a4d] hover:text-white">
                Start Your Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-[#e5e0d8] bg-gradient-to-br from-[#001a4d] via-[#0a2654] to-[#001a4d] py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-1/4 h-96 w-96 bg-[#FFD700] opacity-10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 h-96 w-96 bg-[#FFD700] opacity-10 rounded-full blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#FFD700]/30">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-[#FFD700]/20 p-4">
                  <Users className="h-8 w-8 text-[#FFD700]" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2">5,000+</div>
              <div className="text-sm text-[#FFD700]/80">Active Players</div>
            </div>
            <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#FFD700]/30">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-[#FFD700]/20 p-4">
                  <Trophy className="h-8 w-8 text-[#FFD700]" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-sm text-[#FFD700]/80">Training Programs</div>
            </div>
            <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#FFD700]/30">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-[#FFD700]/20 p-4">
                  <Award className="h-8 w-8 text-[#FFD700]" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2">92%</div>
              <div className="text-sm text-[#FFD700]/80">Players Progressed</div>
            </div>
            <div className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 text-center transition-all duration-300 hover:bg-white/10 hover:border-[#FFD700]/30">
              <div className="flex justify-center mb-4">
                <div className="rounded-full bg-[#FFD700]/20 p-4">
                  <Star className="h-8 w-8 text-[#FFD700]" />
                </div>
              </div>
              <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
              <div className="text-sm text-[#FFD700]/80">Coaching Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Training Programs Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-balance mb-4 text-5xl font-bold text-[#001a4d]">Featured Training Programs</h2>
          <p className="text-lg text-gray-600">Learn from our elite coaching staff and proven methodologies</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Advanced Striker Techniques',
              coach: 'Ahmed Hassan',
              players: '234',
              rating: 4.9,
              price: '$199',
            },
            {
              title: 'Defensive Mastery & Positioning',
              coach: 'Mohamed Samir',
              players: '189',
              rating: 4.8,
              price: '$179',
            },
            {
              title: 'Midfield Control & Game IQ',
              coach: 'Fatima Al-Rashid',
              players: '267',
              rating: 4.9,
              price: '$189',
            },
          ].map((program, i) => (
            <div key={i} className="group overflow-hidden rounded-2xl bg-white border border-[#e5e0d8] transition-all duration-500 hover:shadow-2xl hover:border-[#FFD700]/30 hover:-translate-y-2">
              <div className="relative h-48 bg-gradient-to-br from-[#001a4d] to-[#0a2654] overflow-hidden">
                <div className="absolute inset-0 bg-[#FFD700]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8">
                <h3 className="mb-3 text-xl font-bold text-[#001a4d] group-hover:text-[#FFD700] transition-colors duration-300">{program.title}</h3>
                <p className="mb-6 text-sm text-gray-600 font-medium">Coach: {program.coach}</p>
                <div className="mb-6 flex items-center justify-between pb-6 border-b border-[#e5e0d8]">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-[#FFD700] text-[#FFD700]" />
                      <span className="text-sm font-bold text-[#001a4d]">{program.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({program.players} players)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-2xl font-bold text-[#001a4d]">{program.price}</span>
                  <Button size="sm" className="bg-gradient-to-r from-[#001a4d] to-[#0a2654] text-white transition-all duration-300 hover:shadow-lg">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link href="/training">
            <Button size="lg" className="bg-gradient-to-r from-[#001a4d] to-[#0a2654] text-white shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105 gap-2">
              View All Programs
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-[#e5e0d8] bg-gradient-to-b from-white via-[#f8f7f4] to-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-balance mb-4 text-5xl font-bold text-[#001a4d]">Success Stories From Our Players</h2>
            <p className="text-lg text-gray-600">See how our coaching programs transformed their game</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Omar El-Sayed',
                role: 'Professional Forward',
                comment: 'The striker techniques program transformed my game. I scored 15 goals this season after completing the training.',
                rating: 5,
              },
              {
                name: 'Layla Ahmed',
                role: 'Midfielder',
                comment: 'Exceptional coaching with world-class facilities. The game IQ sessions were invaluable for my development.',
                rating: 5,
              },
              {
                name: 'Hassan Ibrahim',
                role: 'Defender',
                comment: 'The defensive mastery course gave me the confidence to play at a higher level. Highly recommended!',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="group rounded-2xl bg-white border border-[#e5e0d8] p-8 transition-all duration-300 hover:shadow-xl hover:border-[#FFD700]/30 hover:-translate-y-1">
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-[#FFD700] text-[#FFD700]" />
                  ))}
                </div>
                <p className="mb-6 text-gray-600 italic leading-relaxed">{`"${testimonial.comment}"`}</p>
                <div className="border-t border-[#e5e0d8] pt-6">
                  <p className="font-bold text-[#001a4d] group-hover:text-[#FFD700] transition-colors duration-300">{testimonial.name}</p>
                  <p className="text-sm text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#001a4d] via-[#0a2654] to-[#001a4d] px-8 py-20 sm:px-12 sm:py-24 text-center text-white overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-10 right-10 h-64 w-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 h-64 w-64 bg-[#FFD700] opacity-10 rounded-full blur-3xl" />
          </div>
          
          <h2 className="text-balance mb-6 text-5xl font-bold leading-tight">Ready to Elevate Your Game?</h2>
          <p className="text-balance mx-auto mb-10 max-w-2xl text-xl text-[#FFD700]/90">
            Join thousands of elite players perfecting their football skills with world-class coaching and proven methodologies.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-[#001a4d] font-bold shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-105">
              Enroll Now - Start Your Training
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e5e0d8] bg-gradient-to-b from-[#001a4d] to-[#0a1f3d] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 mb-12">
            <div>
              <h4 className="font-bold text-[#FFD700] text-lg mb-6">Programs</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link href="/training" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Training Programs
                  </Link>
                </li>
                <li>
                  <Link href="/coaches" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Our Coaches
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#FFD700] text-lg mb-6">Academy</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link href="/about" className="transition-colors duration-300 hover:text-[#FFD700]">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Blog & Resources
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#FFD700] text-lg mb-6">Legal</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link href="/privacy" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="transition-colors duration-300 hover:text-[#FFD700]">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#FFD700] text-lg mb-6">Support</h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <a href="mailto:info@hadafpro.academy" className="transition-colors duration-300 hover:text-[#FFD700]">
                    info@hadafpro.academy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2026 Hadaf Pro Academy. All rights reserved. ⚽</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
