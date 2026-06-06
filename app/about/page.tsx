'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Trophy, Users, Target, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-bold text-[#001a4d]">
              ⚽ Hadaf Pro Academy
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="border-b border-yellow-300 bg-[#001a4d] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white">About Hadaf Pro Academy</h1>
          <p className="max-w-2xl text-lg text-yellow-100">
            Developing Elite Football Talent and Shaping Champions Globally
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Mission Section */}
        <section className="mb-20">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-[#001a4d]">Our Mission</h2>
              <p className="mb-4 text-lg text-gray-700">
                At Hadaf Pro Academy, we believe that every young footballer has the potential to reach elite levels. Our mission is to provide world-class coaching and training that develops not just better players, but better people.
              </p>
              <p className="text-lg text-gray-700">
                We work with former professional players and certified coaches who bring decades of experience to create comprehensive training programs that combine technical skill development with tactical intelligence and mental strength.
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-[#001a4d] to-[#0a2654] p-12" />
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-[#001a4d]">Our Core Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-yellow-300 bg-white p-8">
              <Target className="mb-4 h-8 w-8 text-[#001a4d]" />
              <h3 className="mb-3 text-xl font-semibold text-[#001a4d]">Excellence</h3>
              <p className="text-gray-700">
                We are committed to world-class coaching standards with elite instructors and cutting-edge training methodologies.
              </p>
            </div>
            <div className="rounded-lg border border-yellow-300 bg-white p-8">
              <Users className="mb-4 h-8 w-8 text-[#001a4d]" />
              <h3 className="mb-3 text-xl font-semibold text-[#001a4d]">Development</h3>
              <p className="text-gray-700">
                We provide personalized coaching adapted to each player&apos;s needs, strengths, and development stage.
              </p>
            </div>
            <div className="rounded-lg border border-yellow-300 bg-white p-8">
              <Award className="mb-4 h-8 w-8 text-[#001a4d]" />
              <h3 className="mb-3 text-xl font-semibold text-[#001a4d]">Impact</h3>
              <p className="text-gray-700">
                We measure success by our players&apos; progression to higher levels and achievements on the pitch.
              </p>
            </div>
          </div>
        </section>

        {/* Coaching Team Section */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-[#001a4d]">Meet Our Coaching Team</h2>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { name: 'Ahmed Hassan', role: 'Lead Attacking Coach', specialty: 'Striker Development' },
              { name: 'Mohamed Samir', role: 'Lead Defensive Coach', specialty: 'Defender Training' },
              { name: 'Fatima Al-Rashid', role: 'Midfield Specialist', specialty: 'Game Intelligence' },
              { name: 'Ali Rashid', role: 'Head Coach', specialty: 'Team Tactics' },
            ].map((member, i) => (
              <div key={i} className="rounded-lg border border-yellow-300 bg-white p-6 text-center">
                <div className="mb-4 h-40 rounded-lg bg-gradient-to-br from-[#001a4d] to-[#0a2654]" />
                <h3 className="mb-1 text-lg font-semibold text-[#001a4d]">{member.name}</h3>
                <p className="mb-2 text-sm font-medium text-yellow-600">{member.role}</p>
                <p className="text-sm text-gray-600">{member.specialty}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="rounded-lg border border-yellow-300 bg-blue-50 p-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-[#001a4d]">150+</div>
              <p className="text-gray-700">Players in Professional Teams</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-[#001a4d]">5,000+</div>
              <p className="text-gray-700">Players Trained Globally</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-[#001a4d]">92%</div>
              <p className="text-gray-700">Player Progression Rate</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-[#001a4d]">30+</div>
              <p className="text-gray-700">Award-Winning Coaches</p>
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="border-t border-yellow-300 bg-[#001a4d] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold">Ready to Join Elite Players Worldwide?</h2>
          <p className="mb-8 text-yellow-100">Begin your transformation at Hadaf Pro Academy today</p>
          <Link href="/sign-up">
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-500 text-[#001a4d]">
              Enroll Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-300 bg-[#001a4d] py-8 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-yellow-100">&copy; 2026 Hadaf Pro Academy. Elevating Football Excellence ⚽</p>
        </div>
      </footer>
    </div>
  )
}
