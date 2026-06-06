import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Users, TrendingUp, Star, DollarSign, LogOut, Plus } from 'lucide-react'
import { getCoachProfile, getCoachCourses, getCoachReviews } from '@/app/actions/instructor'

export default async function InstructorDashboard() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const coachProfile = await getCoachProfile()
  const courses = await getCoachCourses()
  const reviews = await getCoachReviews()

  const totalStudents = courses.reduce((sum, c) => sum + (c.studentCount || 0), 0)
  const totalEarnings = courses.reduce((sum, c) => sum + (Number(c.price) * (c.studentCount || 0)), 0)
  const averageRating =
    reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-bold text-[#001a4d]">
              ⚽ Hadaf Pro Academy
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">Coach: {session.user.name || session.user.email}</span>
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
          <h1 className="mb-2 text-4xl font-bold text-white">Coach Dashboard</h1>
          <p className="text-lg text-yellow-100">Manage your training programs and track player progress</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Stats Overview */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-[#001a4d]">{totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Programs</p>
                <p className="text-3xl font-bold text-[#001a4d]">{courses.filter((c) => c.status === 'published').length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Rating</p>
                <p className="text-3xl font-bold text-[#001a4d]">{averageRating}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Earnings</p>
                <p className="text-3xl font-bold text-[#001a4d]">${totalEarnings.toFixed(0)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Training Programs */}
        <div className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[#001a4d]">My Training Programs</h2>
            <Link href="/instructor/create">
              <Button className="bg-[#001a4d] hover:bg-[#0a2654]">
                <Plus className="mr-2 h-4 w-4" />
                Create Program
              </Button>
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="rounded-lg border border-yellow-300 bg-blue-50 p-12 text-center">
              <p className="mb-4 text-lg text-gray-700">You haven&apos;t created any training programs yet.</p>
              <Link href="/instructor/create">
                <Button className="bg-[#001a4d] hover:bg-[#0a2654]">Create Your First Program</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-yellow-300 bg-white"
                >
                  <div className="h-32 bg-gradient-to-br from-[#001a4d] to-[#0a2654]" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 inline-flex w-fit rounded-full bg-yellow-100 px-3 py-1">
                      <span className={`text-xs font-semibold ${
                        course.status === 'published'
                          ? 'text-green-700'
                          : course.status === 'draft'
                            ? 'text-orange-700'
                            : 'text-gray-700'
                      }`}>
                        {course.status === 'published' ? '✓ Published' : course.status === 'draft' ? '✎ Draft' : 'Archived'}
                      </span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[#001a4d]">{course.title}</h3>
                    <p className="mb-1 text-sm text-gray-600">Category: {course.category || 'Training'}</p>
                    <p className="mb-4 text-sm text-gray-600">Level: {course.level || 'All Levels'}</p>

                    <div className="mt-auto border-t border-gray-100 pt-4">
                      <div className="mb-4 grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-xs text-gray-600">Students</p>
                          <p className="font-bold text-[#001a4d]">{course.studentCount || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Rating</p>
                          <p className="font-bold text-[#001a4d]">{course.rating || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Price</p>
                          <p className="font-bold text-[#001a4d]">${course.price}</p>
                        </div>
                      </div>
                      <Link href={`/instructor/program/${course.id}`}>
                        <Button variant="outline" size="sm" className="w-full border-[#001a4d] text-[#001a4d]">
                          Manage Program
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Reviews */}
        {reviews.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Recent Player Reviews</h2>
            <div className="space-y-4">
              {reviews.slice(0, 5).map((review) => (
                <div key={review.id} className="rounded-lg border border-yellow-300 bg-white p-6">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-[#001a4d]">{review.courseTitle}</h3>
                      {review.title && <p className="text-sm font-medium text-gray-700">{review.title}</p>}
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  {review.comment && <p className="mb-3 text-gray-700">{review.comment}</p>}
                  <p className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="rounded-lg border border-yellow-300 bg-blue-50 p-8">
          <h3 className="mb-4 text-lg font-semibold text-[#001a4d]">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/instructor/create">
              <Button className="bg-[#001a4d] hover:bg-[#0a2654]">
                <Plus className="mr-2 h-4 w-4" />
                Create New Program
              </Button>
            </Link>
            <Link href="/instructor/messages">
              <Button variant="outline" className="border-[#001a4d] text-[#001a4d]">
                View Player Messages
              </Button>
            </Link>
            <Link href="/instructor/analytics">
              <Button variant="outline" className="border-[#001a4d] text-[#001a4d]">
                View Analytics
              </Button>
            </Link>
          </div>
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
