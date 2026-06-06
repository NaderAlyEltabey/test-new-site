'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, CheckCircle, Circle, Play, LogOut } from 'lucide-react'

// Mock data - in production this would come from server actions/database
const mockProgram = {
  id: 1,
  title: 'Advanced Striker Techniques',
  coach: 'Ahmed Hassan',
  progress: 45,
  modules: [
    {
      id: 1,
      title: 'Shooting Fundamentals',
      order: 1,
      lessons: [
        { id: 1, title: 'Proper Foot Placement', duration: 12, completed: true, watched: true },
        { id: 2, title: 'Strike Techniques', duration: 15, completed: true, watched: true },
        { id: 3, title: 'Follow-Through and Balance', duration: 10, completed: false, watched: true },
      ],
    },
    {
      id: 2,
      title: 'Advanced Finishing',
      order: 2,
      lessons: [
        { id: 4, title: 'First Touch Control', duration: 14, completed: false, watched: false },
        { id: 5, title: 'Pressure Situations', duration: 16, completed: false, watched: false },
        { id: 6, title: 'One-on-One Scenarios', duration: 18, completed: false, watched: false },
      ],
    },
    {
      id: 3,
      title: 'Game Positioning',
      order: 3,
      lessons: [
        { id: 7, title: 'Reading the Defense', duration: 12, completed: false, watched: false },
        { id: 8, title: 'Space Exploitation', duration: 13, completed: false, watched: false },
      ],
    },
  ],
}

export default function ProgramPage({ params }: { params: { id: string } }) {
  const [expandedModules, setExpandedModules] = useState<number[]>([0]) // First module expanded by default
  const program = mockProgram

  const toggleModule = (moduleId: number) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    )
  }

  const totalLessons = program.modules.reduce((sum, m) => sum + m.lessons.length, 0)
  const completedLessons = program.modules.reduce(
    (sum, m) => sum + m.lessons.filter((l) => l.completed).length,
    0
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
              <Link href="/dashboard">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                  Back to Dashboard
                </Button>
              </Link>
              <Link href="/api/auth/signout">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="border-b border-yellow-300 bg-[#001a4d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="mb-4 inline-flex text-yellow-300 hover:text-yellow-200">
            ← Back to Dashboard
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">{program.title}</h1>
          <p className="text-lg text-yellow-100">Coach: {program.coach}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Progress Overview */}
        <div className="mb-8 rounded-lg border border-yellow-300 bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-[#001a4d]">Your Progress</h2>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Overall Completion</p>
              <p className="text-3xl font-bold text-[#001a4d]">{program.progress}%</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Lessons Completed</p>
              <p className="text-2xl font-bold text-[#001a4d]">
                {completedLessons} / {totalLessons}
              </p>
            </div>
          </div>
          <div className="h-3 w-full rounded-full bg-gray-200">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all"
              style={{ width: `${program.progress}%` }}
            />
          </div>
        </div>

        {/* Course Content */}
        <div className="mb-8">
          <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Training Modules</h2>
          <div className="space-y-4">
            {program.modules.map((module) => (
              <div key={module.id} className="rounded-lg border border-yellow-300 bg-white overflow-hidden">
                <button
                  onClick={() => toggleModule(module.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-blue-50 transition"
                >
                  <div className="text-left flex-1">
                    <h3 className="font-semibold text-[#001a4d]">{module.title}</h3>
                    <p className="text-sm text-gray-600">
                      {module.lessons.filter((l) => l.completed).length} / {module.lessons.length} lessons completed
                    </p>
                  </div>
                  {expandedModules.includes(module.id) ? (
                    <ChevronUp className="h-6 w-6 text-yellow-500" />
                  ) : (
                    <ChevronDown className="h-6 w-6 text-yellow-500" />
                  )}
                </button>

                {expandedModules.includes(module.id) && (
                  <div className="border-t border-yellow-300 px-6 py-4 bg-blue-50">
                    <div className="space-y-3">
                      {module.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center gap-4 p-4 bg-white rounded-lg">
                          {lesson.completed ? (
                            <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                          ) : (
                            <Circle className="h-6 w-6 text-gray-300 flex-shrink-0" />
                          )}
                          <div className="flex-1">
                            <p className={`font-medium ${lesson.completed ? 'text-green-700' : 'text-gray-900'}`}>
                              {lesson.title}
                            </p>
                            <p className="text-sm text-gray-600">{lesson.duration} minutes</p>
                          </div>
                          <Button
                            className={`${
                              lesson.watched ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-[#001a4d] hover:bg-[#0a2654]'
                            }`}
                            size="sm"
                          >
                            <Play className="mr-2 h-4 w-4" />
                            {lesson.watched ? 'Review' : 'Watch'}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="rounded-lg border border-yellow-300 bg-blue-50 p-6">
          <h3 className="mb-4 text-lg font-bold text-[#001a4d]">Resources & Support</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Download training drills and exercises</li>
            <li>✓ Access coach feedback and personalized tips</li>
            <li>✓ Join community discussions with other players</li>
            <li>✓ Chat with your assigned coach during office hours</li>
          </ul>
          <Button className="mt-6 bg-[#001a4d] hover:bg-[#0a2654] w-full">Contact Your Coach</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-300 bg-[#001a4d] py-8 text-white mt-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-yellow-100">&copy; 2026 Hadaf Pro Academy. Elevating Football Excellence ⚽</p>
        </div>
      </footer>
    </div>
  )
}
