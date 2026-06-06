'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Star, Users, Clock, CheckCircle, LogOut } from 'lucide-react'
import { createCheckoutSession } from '@/app/actions/payments'

// Mock course data - in production this would come from database
const mockCourse = {
  id: 1,
  slug: 'advanced-striker-techniques',
  title: 'Advanced Striker Techniques',
  coach: 'Ahmed Hassan',
  price: 199,
  category: 'Attacking',
  level: 'Advanced',
  rating: 4.9,
  reviews: 234,
  students: 1250,
  duration: '8 weeks',
  lessons: 24,
  description:
    'Master shooting, positioning, and finishing techniques from elite coaches. This comprehensive program covers advanced striker techniques including precision shooting, movement off the ball, positioning in the box, and decision-making in high-pressure situations.',
  fullDescription: `
    Become an elite striker with our comprehensive training program designed by professional football coaches with decades of experience.
    
    This 8-week course is structured to take you from intermediate to advanced striker techniques. You'll master the skills that separate good forwards from elite goal scorers.
    
    What You'll Learn:
    - Advanced shooting techniques and accuracy
    - Strategic positioning and movement
    - One-on-one finishing drills
    - Reading defense and exploiting spaces
    - Game intelligence and decision-making
    - Confidence building under pressure
    
    Each module includes video demonstrations, practice drills, and personalized coaching feedback.
  `,
  modules: [
    { title: 'Shooting Fundamentals', lessons: 3 },
    { title: 'Advanced Finishing', lessons: 3 },
    { title: 'Game Positioning', lessons: 2 },
    { title: 'Movement & Spacing', lessons: 3 },
    { title: 'One-on-One Scenarios', lessons: 4 },
    { title: 'Pressure Situations', lessons: 2 },
    { title: 'Video Analysis', lessons: 4 },
    { title: 'Live Coaching Sessions', lessons: 3 },
  ],
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const [isLoading, setIsLoading] = useState(false)
  const course = mockCourse

  const handleEnroll = async () => {
    setIsLoading(true)
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : ''
      const result = await createCheckoutSession(course.id, origin)
      if (result.url) {
        window.location.href = result.url
      }
    } catch (error) {
      console.error('Enrollment error:', error)
      alert('Unable to process enrollment. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-bold text-[#001a4d]">
              ⚽ Hadaf Pro Academy
            </Link>
            <Link href="/training">
              <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Programs
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="border-b border-yellow-300 bg-[#001a4d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white">{course.title}</h1>
          <p className="mb-4 text-lg text-yellow-100">Coach: {course.coach}</p>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-yellow-100">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span>
                {course.rating} ({course.reviews} reviews)
              </span>
            </div>
            <div className="flex items-center gap-2 text-yellow-100">
              <Users className="h-5 w-5" />
              <span>{course.students.toLocaleString()} players enrolled</span>
            </div>
            <div className="flex items-center gap-2 text-yellow-100">
              <Clock className="h-5 w-5" />
              <span>{course.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Course Details */}
          <div className="lg:col-span-2">
            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">About This Program</h2>
              <p className="mb-6 whitespace-pre-line text-gray-700">{course.fullDescription}</p>
            </section>

            {/* Course Structure */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">What You'll Learn</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {course.modules.map((module, index) => (
                  <div key={index} className="flex gap-3 rounded-lg border border-yellow-300 bg-white p-4">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500" />
                    <div>
                      <h3 className="font-semibold text-[#001a4d]">{module.title}</h3>
                      <p className="text-sm text-gray-600">{module.lessons} lessons</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Requirements */}
            <section className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Program Requirements</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500" />
                  <span>Basic football skills (intermediate level recommended)</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500" />
                  <span>Access to a football field or training space</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500" />
                  <span>Commitment to practice 3-4 hours per week</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-500" />
                  <span>Growth mindset and willingness to receive feedback</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border-2 border-yellow-300 bg-white p-8 shadow-lg">
              <div className="mb-6">
                <p className="text-sm text-gray-600">Program Price</p>
                <p className="text-4xl font-bold text-[#001a4d]">${course.price}</p>
                <p className="mt-2 text-xs text-gray-500">One-time payment • Lifetime access</p>
              </div>

              <div className="mb-6 space-y-3 border-t border-yellow-300 pt-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-700">{course.duration} program</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-700">{course.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-700">{course.rating} rated</span>
                </div>
              </div>

              <Button
                onClick={handleEnroll}
                disabled={isLoading}
                className="mb-4 w-full bg-[#001a4d] text-base font-semibold hover:bg-[#0a2654]"
              >
                {isLoading ? 'Processing...' : 'Enroll Now'}
              </Button>

              <Link href="/dashboard">
                <Button variant="outline" className="w-full border-[#001a4d] text-[#001a4d]">
                  View My Dashboard
                </Button>
              </Link>

              <div className="mt-6 space-y-2 border-t border-yellow-300 pt-6 text-center text-xs text-gray-600">
                <p>⭐ 30-day money-back guarantee</p>
                <p>📧 24/7 email support</p>
                <p>💰 Secure payment with Stripe</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-yellow-300 bg-[#001a4d] py-8 text-white mt-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-yellow-100">&copy; 2026 Hadaf Pro Academy. Elevating Football Excellence ⚽</p>
        </div>
      </footer>
    </div>
  )
}
