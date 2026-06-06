'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Star, Search } from 'lucide-react'
import { useState } from 'react'

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const courses = [
    {
      id: 1,
      title: 'Advanced Business Strategy',
      description: 'Master strategic planning and business development techniques',
      instructor: 'Sarah Johnson',
      students: '12,543',
      rating: 4.9,
      price: '$99',
      category: 'Business',
      level: 'Advanced',
    },
    {
      id: 2,
      title: 'Modern Web Development',
      description: 'Learn latest web technologies and best practices',
      instructor: 'Alex Chen',
      students: '8,921',
      rating: 4.8,
      price: '$79',
      category: 'Technology',
      level: 'Intermediate',
    },
    {
      id: 3,
      title: 'Digital Marketing Mastery',
      description: 'Complete guide to modern digital marketing strategies',
      instructor: 'Emma Wilson',
      students: '15,234',
      rating: 4.9,
      price: '$89',
      category: 'Marketing',
      level: 'Beginner',
    },
    {
      id: 4,
      title: 'Data Science Fundamentals',
      description: 'Introduction to data science and machine learning',
      instructor: 'Dr. James Park',
      students: '9,876',
      rating: 4.7,
      price: '$109',
      category: 'Technology',
      level: 'Intermediate',
    },
    {
      id: 5,
      title: 'Leadership Excellence',
      description: 'Develop leadership skills for modern executives',
      instructor: 'Michael Brown',
      students: '7,654',
      rating: 4.9,
      price: '$119',
      category: 'Business',
      level: 'Advanced',
    },
    {
      id: 6,
      title: 'UX/UI Design Principles',
      description: 'Create beautiful and functional user experiences',
      instructor: 'Lisa Chen',
      students: '5,432',
      rating: 4.8,
      price: '$89',
      category: 'Design',
      level: 'Beginner',
    },
  ]

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-slate-900">Explore Our Courses</h1>
          <p className="text-lg text-slate-600">Find the perfect course to advance your career</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-lg"
            >
              <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100" />
              <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {course.level}
                  </span>
                  <span className="text-xs font-medium text-slate-600">{course.category}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{course.title}</h3>
                <p className="mb-4 text-sm text-slate-600">{course.description}</p>
                <p className="mb-4 text-sm text-slate-600">by {course.instructor}</p>
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-slate-900">{course.rating}</span>
                  </div>
                  <span className="text-sm text-slate-600">({course.students} students)</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-lg font-bold text-slate-900">{course.price}</span>
                  <Link href={`/courses/${course.id}`}>
                    <Button size="sm">View Course</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">No courses found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
