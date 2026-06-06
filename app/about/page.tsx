'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Users, Target, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-slate-900">About Hadaf Pro Academy</h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Empowering professionals worldwide to achieve their career goals through quality online education
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Mission Section */}
        <section className="mb-20">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-slate-900">Our Mission</h2>
              <p className="mb-4 text-lg text-slate-600">
                At Hadaf Pro Academy, we believe that quality education should be accessible to everyone, everywhere. Our mission is to
                provide world-class online courses that empower professionals to advance their careers and achieve their goals.
              </p>
              <p className="text-lg text-slate-600">
                We partner with industry experts and thought leaders to create courses that combine theoretical knowledge with practical
                skills, ensuring our students can immediately apply what they learn in their professional lives.
              </p>
            </div>
            <div className="rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 p-12" />
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">Our Core Values</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Target className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="mb-3 text-xl font-semibold text-slate-900">Excellence</h3>
              <p className="text-slate-600">
                We are committed to delivering the highest quality courses with expert instructors and cutting-edge content.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Users className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="mb-3 text-xl font-semibold text-slate-900">Accessibility</h3>
              <p className="text-slate-600">
                Education should be available to everyone. We provide flexible learning options and competitive pricing.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-8">
              <Award className="mb-4 h-8 w-8 text-blue-600" />
              <h3 className="mb-3 text-xl font-semibold text-slate-900">Impact</h3>
              <p className="text-slate-600">
                We measure success by the career advancements and achievements of our students.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">Meet Our Team</h2>
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { name: 'Sarah Johnson', role: 'Founder & CEO', expertise: 'Business Strategy' },
              { name: 'Alex Chen', role: 'Head of Curriculum', expertise: 'Technology' },
              { name: 'Emma Wilson', role: 'Director of Partnerships', expertise: 'Corporate Training' },
              { name: 'James Park', role: 'Lead Instructor', expertise: 'Data Science' },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="mb-4 h-40 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100" />
                <h3 className="mb-1 text-lg font-semibold text-slate-900">{member.name}</h3>
                <p className="mb-2 text-sm font-medium text-blue-600">{member.role}</p>
                <p className="text-sm text-slate-600">{member.expertise}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="rounded-lg border border-slate-200 bg-slate-50 p-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-blue-600">50K+</div>
              <p className="text-slate-600">Active Students Worldwide</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-blue-600">200+</div>
              <p className="text-slate-600">Expert-Led Courses</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-blue-600">95%</div>
              <p className="text-slate-600">Career Success Rate</p>
            </div>
            <div className="text-center">
              <div className="mb-4 text-4xl font-bold text-blue-600">15+</div>
              <p className="text-slate-600">Years of Experience</p>
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section className="border-t border-slate-200 bg-gradient-to-r from-blue-600 to-indigo-600 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold">Ready to Join Our Community?</h2>
          <p className="mb-8 text-blue-100">Start your learning journey today with Hadaf Pro Academy</p>
          <Link href="/sign-up">
            <Button size="lg" variant="secondary">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
