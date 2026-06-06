'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Star, Search } from 'lucide-react'
import { useState } from 'react'

export default function TrainingPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const programs = [
    {
      id: 1,
      title: 'Advanced Striker Techniques',
      description: 'Master shooting, positioning, and finishing techniques from elite coaches',
      coach: 'Ahmed Hassan',
      players: '234',
      rating: 4.9,
      price: '$199',
      category: 'Attacking',
      level: 'Advanced',
    },
    {
      id: 2,
      title: 'Defensive Mastery & Positioning',
      description: 'Learn defensive strategies, positioning, and game reading',
      coach: 'Mohamed Samir',
      players: '189',
      rating: 4.8,
      price: '$179',
      category: 'Defending',
      level: 'Intermediate',
    },
    {
      id: 3,
      title: 'Midfield Control & Game IQ',
      description: 'Complete guide to midfield play, passing, and tactical awareness',
      coach: 'Fatima Al-Rashid',
      players: '267',
      rating: 4.9,
      price: '$189',
      category: 'Midfield',
      level: 'Beginner',
    },
    {
      id: 4,
      title: 'Goalkeeper Fundamentals',
      description: 'Essential skills for modern goalkeeping and distribution',
      coach: 'Dr. Hassan Al-Mansouri',
      players: '98',
      rating: 4.8,
      price: '$209',
      category: 'Goalkeeping',
      level: 'Intermediate',
    },
    {
      id: 5,
      title: 'Physical Conditioning for Football',
      description: 'Sport-specific fitness, injury prevention, and performance enhancement',
      coach: 'Sofia Garcia',
      players: '345',
      rating: 4.9,
      price: '$159',
      category: 'Fitness',
      level: 'All Levels',
    },
    {
      id: 6,
      title: 'Team Tactics & Strategic Play',
      description: 'Understanding formations, team strategies, and game planning',
      coach: 'Ali Rashid',
      players: '156',
      rating: 4.7,
      price: '$199',
      category: 'Tactics',
      level: 'Advanced',
    },
  ]

  const filteredPrograms = programs.filter((program) =>
    program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    program.coach.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
              <Link href="/sign-up">
                <Button size="sm" className="bg-[#001a4d] hover:bg-[#0a2654]">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="border-b border-yellow-300 bg-[#001a4d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-balance mb-4 text-4xl font-bold text-white">Training Programs</h1>
          <p className="text-lg text-yellow-100">Choose from our comprehensive selection of professional football training programs</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search programs by title or coach..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-gray-700 focus:border-[#001a4d] focus:outline-none"
          />
        </div>
      </section>

      {/* Programs Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="flex flex-col overflow-hidden rounded-lg border border-yellow-300 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="h-40 bg-gradient-to-br from-[#001a4d] to-[#0a2654]" />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 inline-flex w-fit rounded-full bg-yellow-100 px-3 py-1">
                  <span className="text-xs font-semibold text-[#001a4d]">{program.category}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#001a4d]">{program.title}</h3>
                <p className="mb-4 text-sm text-gray-600">{program.description}</p>
                <p className="mb-4 text-sm font-medium text-gray-700">Coach: {program.coach}</p>
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-[#001a4d]">{program.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">({program.players} players)</span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-lg font-bold text-[#001a4d]">{program.price}</span>
                  <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                    Enroll Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredPrograms.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-600">No programs found. Try a different search term.</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="border-t border-yellow-300 bg-blue-50 py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-[#001a4d]">Can&apos;t find what you&apos;re looking for?</h2>
          <p className="mb-8 text-lg text-gray-700">Contact our coaching team to discuss custom training programs tailored to your needs.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-[#001a4d] hover:bg-[#0a2654]">
              Get in Touch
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
