import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { LogOut, Edit, Users, BarChart3 } from 'lucide-react'
import { getCourseEnrollments } from '@/app/actions/instructor'

// Mock course data - in production this would come from database
const mockCourse = {
  id: 1,
  title: 'Advanced Striker Techniques',
  slug: 'advanced-striker-techniques',
  description: 'Master shooting, positioning, and finishing techniques from elite coaches',
  price: '199',
  category: 'Attacking',
  level: 'Advanced',
  status: 'published',
  studentCount: 234,
  rating: 4.9,
  modules: [
    {
      id: 1,
      title: 'Shooting Fundamentals',
      lessonCount: 3,
    },
    {
      id: 2,
      title: 'Advanced Finishing',
      lessonCount: 3,
    },
    {
      id: 3,
      title: 'Game Positioning',
      lessonCount: 2,
    },
  ],
}

export default async function InstructorProgramPage({ params }: { params: { id: string } }) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const enrollments = await getCourseEnrollments(parseInt(params.id))
  const activeEnrollments = enrollments.filter((e) => e.status === 'active')
  const completedEnrollments = enrollments.filter((e) => e.status === 'completed')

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
              <Link href="/instructor">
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
          <Link href="/instructor" className="mb-4 inline-flex text-yellow-300 hover:text-yellow-200">
            ← Back to Dashboard
          </Link>
          <h1 className="mb-2 text-4xl font-bold text-white">{mockCourse.title}</h1>
          <p className="text-lg text-yellow-100">
            Category: {mockCourse.category} • Level: {mockCourse.level}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <p className="text-sm text-gray-600">Total Enrollments</p>
            <p className="text-3xl font-bold text-[#001a4d]">{enrollments.length}</p>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <p className="text-sm text-gray-600">Active Learners</p>
            <p className="text-3xl font-bold text-[#001a4d]">{activeEnrollments.length}</p>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <p className="text-sm text-gray-600">Completed</p>
            <p className="text-3xl font-bold text-[#001a4d]">{completedEnrollments.length}</p>
          </div>
        </div>

        {/* Program Details */}
        <div className="mb-8 rounded-lg border border-yellow-300 bg-white p-8">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#001a4d]">Program Details</h2>
              <p className="mt-2 text-gray-700">{mockCourse.description}</p>
            </div>
            <Link href={`/instructor/program/${mockCourse.id}/edit`}>
              <Button className="bg-[#001a4d] hover:bg-[#0a2654]">
                <Edit className="mr-2 h-4 w-4" />
                Edit Program
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-600">Price</p>
              <p className="text-2xl font-bold text-[#001a4d]">${mockCourse.price}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="text-2xl font-bold text-green-600">Published</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-[#001a4d]">{mockCourse.rating}/5</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-[#001a4d]">${(Number(mockCourse.price) * mockCourse.studentCount).toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Course Structure */}
        <div className="mb-8 rounded-lg border border-yellow-300 bg-white p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#001a4d]">Course Structure</h2>
            <Link href={`/instructor/program/${mockCourse.id}/edit`}>
              <Button variant="outline" className="border-[#001a4d] text-[#001a4d]">
                <Edit className="mr-2 h-4 w-4" />
                Edit Content
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {mockCourse.modules.map((module, index) => (
              <div key={module.id} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <h3 className="font-semibold text-[#001a4d]">
                  Module {index + 1}: {module.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{module.lessonCount} lessons</p>
              </div>
            ))}
          </div>

          <Button className="mt-6 bg-[#001a4d] hover:bg-[#0a2654] w-full">
            + Add New Module
          </Button>
        </div>

        {/* Student Enrollments */}
        <div className="mb-8">
          <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Student Enrollments</h2>
          {enrollments.length === 0 ? (
            <div className="rounded-lg border border-yellow-300 bg-blue-50 p-8 text-center">
              <Users className="mx-auto mb-4 h-12 w-12 text-gray-400" />
              <p className="text-gray-700">No enrollments yet. Share your program to attract players!</p>
            </div>
          ) : (
            <div className="rounded-lg border border-yellow-300 bg-white overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-yellow-300 bg-blue-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#001a4d]">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#001a4d]">Enrolled Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#001a4d]">Last Accessed</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-[#001a4d]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {enrollments.slice(0, 10).map((enrollment) => (
                      <tr key={enrollment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                              enrollment.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : enrollment.status === 'completed'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {enrollment.status === 'active' ? '🔄 Active' : enrollment.status === 'completed' ? '✓ Completed' : 'Paused'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {new Date(enrollment.enrolledAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {enrollment.lastAccessedAt
                            ? new Date(enrollment.lastAccessedAt).toLocaleDateString()
                            : 'Never'}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                            Message
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {enrollments.length > 10 && (
                <div className="border-t border-yellow-300 bg-blue-50 px-6 py-4 text-center">
                  <Button variant="outline" className="border-[#001a4d] text-[#001a4d]">
                    View All {enrollments.length} Enrollments
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Performance Metrics */}
        <div className="rounded-lg border border-yellow-300 bg-blue-50 p-8">
          <h3 className="mb-4 text-lg font-bold text-[#001a4d]">Performance Insights</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-[#001a4d]">
                {enrollments.length > 0
                  ? Math.round((completedEnrollments.length / enrollments.length) * 100)
                  : 0}
                %
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Average Engagement</p>
              <p className="text-2xl font-bold text-[#001a4d]">85%</p>
            </div>
          </div>
          <Link href={`/instructor/program/${mockCourse.id}/analytics`}>
            <Button className="mt-6 bg-[#001a4d] hover:bg-[#0a2654]">
              <BarChart3 className="mr-2 h-4 w-4" />
              View Detailed Analytics
            </Button>
          </Link>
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
