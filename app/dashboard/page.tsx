import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BookOpen, Award, TrendingUp, LogOut, Menu } from 'lucide-react'
import { getPlayerEnrollments, getPlayerCertificates } from '@/app/actions/dashboard'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const enrollments = await getPlayerEnrollments()
  const certificates = await getPlayerCertificates()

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
              <span className="text-sm text-gray-700">Welcome, {session.user.name || session.user.email}</span>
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
          <h1 className="mb-2 text-4xl font-bold text-white">Your Training Dashboard</h1>
          <p className="text-lg text-yellow-100">Track your progress and continue your football development journey</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Stats Overview */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Programs</p>
                <p className="text-3xl font-bold text-[#001a4d]">
                  {enrollments.filter((e) => e.status === 'active').length}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed Programs</p>
                <p className="text-3xl font-bold text-[#001a4d]">
                  {enrollments.filter((e) => e.status === 'completed').length}
                </p>
              </div>
              <Award className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Certificates Earned</p>
                <p className="text-3xl font-bold text-[#001a4d]">{certificates.length}</p>
              </div>
              <Award className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Progress</p>
                <p className="text-3xl font-bold text-[#001a4d]">
                  {enrollments.length > 0
                    ? Math.round(enrollments.reduce((sum, e) => sum + (e.progress || 0), 0) / enrollments.length)
                    : 0}
                  %
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Active Programs */}
        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">My Training Programs</h2>
          {enrollments.length === 0 ? (
            <div className="rounded-lg border border-yellow-300 bg-blue-50 p-12 text-center">
              <p className="mb-4 text-lg text-gray-700">You haven&apos;t enrolled in any training programs yet.</p>
              <Link href="/training">
                <Button className="bg-[#001a4d] hover:bg-[#0a2654]">Explore Training Programs</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {enrollments.map((enrollment) => (
                <div key={enrollment.id} className="flex flex-col overflow-hidden rounded-lg border border-yellow-300 bg-white">
                  <div className="h-32 bg-gradient-to-br from-[#001a4d] to-[#0a2654]" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 inline-flex w-fit rounded-full bg-yellow-100 px-3 py-1">
                      <span className="text-xs font-semibold text-[#001a4d]">{enrollment.courseCategory || 'Training'}</span>
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[#001a4d]">{enrollment.title}</h3>
                    <p className="mb-4 text-sm text-gray-600">Level: {enrollment.courseLevel || 'All Levels'}</p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-700">Progress</span>
                        <span className="text-xs font-bold text-[#001a4d]">{enrollment.progress || 0}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-yellow-500 transition-all"
                          style={{ width: `${enrollment.progress || 0}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                      <span
                        className={`text-xs font-semibold ${
                          enrollment.status === 'active'
                            ? 'text-green-600'
                            : enrollment.status === 'completed'
                              ? 'text-blue-600'
                              : 'text-gray-600'
                        }`}
                      >
                        {enrollment.status === 'active' ? '🔄 Active' : enrollment.status === 'completed' ? '✓ Completed' : 'Paused'}
                      </span>
                      <Link href={`/dashboard/program/${enrollment.courseId}`}>
                        <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                          Continue
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certificates */}
        {certificates.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Your Certificates</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {certificates.map((cert) => (
                <div key={cert.id} className="rounded-lg border border-yellow-300 bg-white p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Certificate of Completion</p>
                      <h3 className="mb-2 text-lg font-semibold text-[#001a4d]">{cert.courseTitle}</h3>
                      <p className="mb-3 text-xs text-gray-500">Certificate #: {cert.certificateNumber}</p>
                      <p className="text-xs text-gray-600">
                        Issued: {new Date(cert.issuedAt).toLocaleDateString()}
                      </p>
                      {cert.expiresAt && (
                        <p className="text-xs text-gray-600">
                          Expires: {new Date(cert.expiresAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <Award className="h-8 w-8 text-yellow-500" />
                  </div>
                  {cert.downloadUrl && (
                    <Link href={cert.downloadUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="mt-4 w-full border-[#001a4d] text-[#001a4d]">
                        Download Certificate
                      </Button>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="rounded-lg border border-yellow-300 bg-blue-50 p-8">
          <h3 className="mb-4 text-lg font-semibold text-[#001a4d]">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/training">
              <Button className="bg-[#001a4d] hover:bg-[#0a2654]">Explore More Programs</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-[#001a4d] text-[#001a4d]">
                Get Coaching Support
              </Button>
            </Link>
          </div>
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
