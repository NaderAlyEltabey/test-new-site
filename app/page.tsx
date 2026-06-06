'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Star, Users, BookOpen, Award } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <span className="text-sm font-bold text-white">H</span>
              </div>
              <span className="text-lg font-bold text-slate-900">Hadaf Pro</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <Link href="/courses" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                Courses
              </Link>
              <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                About
              </Link>
              <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                Blog
              </Link>
              <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-blue-600">
                Contact
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/sign-in">
                <Button variant="outline" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6 inline-flex rounded-full bg-blue-100 px-4 py-2">
            <span className="text-sm font-medium text-blue-700">🎓 Master New Skills Online</span>
          </div>
          <h1 className="text-balance mx-auto mb-6 max-w-3xl text-5xl font-bold text-slate-900 sm:text-6xl">
            Transform Your Career With Premium Online Courses
          </h1>
          <p className="text-balance mx-auto mb-8 max-w-2xl text-xl text-slate-600">
            Learn from industry experts and advance your skills in business, technology, and professional development. Start your journey today.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/courses">
              <Button size="lg" className="gap-2">
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="outline" size="lg">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="flex justify-center">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mt-4 text-3xl font-bold text-slate-900">50K+</div>
              <div className="text-sm text-slate-600">Active Students</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mt-4 text-3xl font-bold text-slate-900">200+</div>
              <div className="text-sm text-slate-600">Expert Courses</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mt-4 text-3xl font-bold text-slate-900">95%</div>
              <div className="text-sm text-slate-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mt-4 text-3xl font-bold text-slate-900">4.9/5</div>
              <div className="text-sm text-slate-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-balance mb-4 text-4xl font-bold text-slate-900">Featured Courses</h2>
          <p className="text-lg text-slate-600">Start learning from our most popular courses</p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Advanced Business Strategy',
              instructor: 'Sarah Johnson',
              students: '12,543',
              rating: 4.9,
              price: '$99',
            },
            {
              title: 'Modern Web Development',
              instructor: 'Alex Chen',
              students: '8,921',
              rating: 4.8,
              price: '$79',
            },
            {
              title: 'Digital Marketing Mastery',
              instructor: 'Emma Wilson',
              students: '15,234',
              rating: 4.9,
              price: '$89',
            },
          ].map((course, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-lg">
              <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100" />
              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{course.title}</h3>
                <p className="mb-4 text-sm text-slate-600">by {course.instructor}</p>
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-slate-900">{course.rating}</span>
                  </div>
                  <span className="text-sm text-slate-600">({course.students} students)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">{course.price}</span>
                  <Button variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/courses">
            <Button variant="outline" size="lg">
              View All Courses
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-balance mb-4 text-4xl font-bold text-slate-900">Loved by Students Worldwide</h2>
            <p className="text-lg text-slate-600">See what our students have to say</p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Michael Rodriguez',
                role: 'Product Manager',
                comment: 'The courses transformed my career. I got promoted within 3 months of completing the program.',
                rating: 5,
              },
              {
                name: 'Jessica Lee',
                role: 'Data Analyst',
                comment: 'Excellent instructors and practical projects. Worth every penny.',
                rating: 5,
              },
              {
                name: 'David Martinez',
                role: 'Startup Founder',
                comment: 'The business strategy course gave me the confidence to launch my own venture.',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div key={i} className="rounded-lg bg-white p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 text-slate-600">{`"${testimonial.comment}"`}</p>
                <div className="border-t border-slate-100 pt-4">
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white">
          <h2 className="text-balance mb-4 text-4xl font-bold">Ready to Transform Your Career?</h2>
          <p className="text-balance mb-8 text-lg text-blue-100">
            Join thousands of professionals taking control of their future.
          </p>
          <Link href="/sign-up">
            <Button size="lg" variant="secondary">
              Get Started Free Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h4 className="font-semibold">Platform</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/courses" className="hover:text-white">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href="/instructors" className="hover:text-white">
                    Instructors
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Legal</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <a href="mailto:support@hadafpro.com" className="hover:text-white">
                    support@hadafpro.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2026 Hadaf Pro Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
