'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Star, Users, Trophy, Award } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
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
              <span className="text-lg font-bold text-[#001a4d]">Hadaf Pro Academy</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <Link href="/training" className="text-sm font-medium text-[#001a4d] hover:text-yellow-600">
                Training Programs
              </Link>
              <Link href="/about" className="text-sm font-medium text-[#001a4d] hover:text-yellow-600">
                About
              </Link>
              <Link href="/blog" className="text-sm font-medium text-[#001a4d] hover:text-yellow-600">
                Blog
              </Link>
              <Link href="/contact" className="text-sm font-medium text-[#001a4d] hover:text-yellow-600">
                Contact
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm" className="bg-[#001a4d] hover:bg-[#0a2654]">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6 inline-flex rounded-full bg-yellow-100 px-4 py-2">
            <span className="text-sm font-medium text-[#001a4d]">⚽ Develop Your Football Excellence</span>
          </div>
          <h1 className="text-balance mx-auto mb-6 max-w-3xl text-5xl font-bold text-[#001a4d] sm:text-6xl">
            Master Your Football Skills With Elite Coaching
          </h1>
          <p className="text-balance mx-auto mb-8 max-w-2xl text-xl text-gray-700">
            Train with world-class football coaches and develop advanced techniques, tactics, and game intelligence. Take your football career to the next level.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/training">
              <Button size="lg" className="gap-2 bg-[#001a4d] hover:bg-[#0a2654]">
                Explore Training Programs
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="outline" size="lg" className="border-[#001a4d] text-[#001a4d]">
                Start Your Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-yellow-300 bg-[#001a4d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="flex justify-center">
                <Users className="h-8 w-8 text-yellow-400" />
              </div>
              <div className="mt-4 text-3xl font-bold text-white">5,000+</div>
              <div className="text-sm text-yellow-200">Active Players</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <Trophy className="h-8 w-8 text-yellow-400" />
              </div>
              <div className="mt-4 text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-yellow-200">Training Programs</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <Award className="h-8 w-8 text-yellow-400" />
              </div>
              <div className="mt-4 text-3xl font-bold text-white">92%</div>
              <div className="text-sm text-yellow-200">Players Progressed</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <Star className="h-8 w-8 text-yellow-400" />
              </div>
              <div className="mt-4 text-3xl font-bold text-white">4.9/5</div>
              <div className="text-sm text-yellow-200">Coaching Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Training Programs Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-balance mb-4 text-4xl font-bold text-[#001a4d]">Featured Training Programs</h2>
          <p className="text-lg text-gray-700">Learn from our elite coaching staff and proven methodologies</p>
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
            <div key={i} className="overflow-hidden rounded-lg border border-yellow-300 bg-white transition-shadow hover:shadow-lg">
              <div className="h-40 bg-gradient-to-br from-[#001a4d] to-[#0a2654]" />
              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-[#001a4d]">{program.title}</h3>
                <p className="mb-4 text-sm text-gray-600">Coach: {program.coach}</p>
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-[#001a4d]">{program.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">({program.players} players)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-[#001a4d]">{program.price}</span>
                  <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/training">
            <Button variant="outline" size="lg" className="border-[#001a4d] text-[#001a4d]">
              View All Programs
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-yellow-300 bg-blue-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-balance mb-4 text-4xl font-bold text-[#001a4d]">Success Stories From Our Players</h2>
            <p className="text-lg text-gray-700">See how our coaching programs transformed their game</p>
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
              <div key={i} className="rounded-lg border border-yellow-300 bg-white p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 text-gray-700">{`"${testimonial.comment}"`}</p>
                <div className="border-t border-yellow-200 pt-4">
                  <p className="font-semibold text-[#001a4d]">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#001a4d] to-[#0a2654] px-8 py-16 text-center text-white">
          <h2 className="text-balance mb-4 text-4xl font-bold">Ready to Elevate Your Game?</h2>
          <p className="text-balance mb-8 text-lg text-yellow-100">
            Join thousands of elite players perfecting their football skills.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-[#001a4d]">
              Enroll Now - Start Your Training
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-300 bg-[#001a4d] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h4 className="font-semibold text-yellow-400">Programs</h4>
              <ul className="mt-4 space-y-2 text-sm text-blue-100">
                <li>
                  <Link href="/training" className="hover:text-yellow-400">
                    Training Programs
                  </Link>
                </li>
                <li>
                  <Link href="/coaches" className="hover:text-yellow-400">
                    Our Coaches
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-yellow-400">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-400">Academy</h4>
              <ul className="mt-4 space-y-2 text-sm text-blue-100">
                <li>
                  <Link href="/about" className="hover:text-yellow-400">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-yellow-400">
                    Blog & Resources
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-yellow-400">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-400">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-blue-100">
                <li>
                  <Link href="/privacy" className="hover:text-yellow-400">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-yellow-400">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-yellow-400">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-blue-100">
                <li>
                  <a href="mailto:info@hadafpro.academy" className="hover:text-yellow-400">
                    info@hadafpro.academy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-yellow-300 pt-8 text-center text-sm text-yellow-100">
            <p>&copy; 2026 Hadaf Pro Academy. All rights reserved. ⚽</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
