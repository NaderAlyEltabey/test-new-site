import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Users, BarChart3, Settings, LogOut, ShoppingCart, AlertCircle } from 'lucide-react'

export default async function AdminDashboard() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  // In a real app, you'd check if the user is an admin
  // For now, we're allowing this for demo purposes

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-bold text-[#001a4d]">
              ⚽ Hadaf Pro Academy Admin
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">Admin: {session.user.name || session.user.email}</span>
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
          <h1 className="mb-2 text-4xl font-bold text-white">Platform Administration</h1>
          <p className="text-lg text-yellow-100">Manage users, programs, payments, and platform settings</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Platform Stats */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-3xl font-bold text-[#001a4d]">2,345</p>
              </div>
              <Users className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-[#001a4d]">$45.2K</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Programs</p>
                <p className="text-3xl font-bold text-[#001a4d]">42</p>
              </div>
              <BarChart3 className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="rounded-lg border border-yellow-300 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Issues</p>
                <p className="text-3xl font-bold text-[#001a4d]">5</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Admin Sections */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* User Management */}
          <div className="rounded-lg border border-yellow-300 bg-white p-8">
            <div className="mb-6 flex items-center gap-3">
              <Users className="h-6 w-6 text-[#001a4d]" />
              <h2 className="text-2xl font-bold text-[#001a4d]">User Management</h2>
            </div>
            <p className="mb-6 text-gray-700">
              Manage all users, coaches, and admins. View user activity, handle disputes, and moderate content.
            </p>
            <div className="space-y-2">
              <Link href="/admin/users">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  View All Users
                </Button>
              </Link>
              <Link href="/admin/users/players">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Manage Players
                </Button>
              </Link>
              <Link href="/admin/users/coaches">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Manage Coaches
                </Button>
              </Link>
            </div>
          </div>

          {/* Program Management */}
          <div className="rounded-lg border border-yellow-300 bg-white p-8">
            <div className="mb-6 flex items-center gap-3">
              <BarChart3 className="h-6 w-6 text-[#001a4d]" />
              <h2 className="text-2xl font-bold text-[#001a4d]">Program Management</h2>
            </div>
            <p className="mb-6 text-gray-700">
              Review, approve, or reject training programs. Monitor quality standards and manage program content.
            </p>
            <div className="space-y-2">
              <Link href="/admin/programs">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  View All Programs
                </Button>
              </Link>
              <Link href="/admin/programs/pending">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Pending Approval (3)
                </Button>
              </Link>
              <Link href="/admin/programs/reported">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Reported Content (2)
                </Button>
              </Link>
            </div>
          </div>

          {/* Payment Management */}
          <div className="rounded-lg border border-yellow-300 bg-white p-8">
            <div className="mb-6 flex items-center gap-3">
              <ShoppingCart className="h-6 w-6 text-[#001a4d]" />
              <h2 className="text-2xl font-bold text-[#001a4d]">Payment Management</h2>
            </div>
            <p className="mb-6 text-gray-700">
              Monitor transactions, manage refunds, and track revenue. View payment history and dispute resolution.
            </p>
            <div className="space-y-2">
              <Link href="/admin/payments">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  View Transactions
                </Button>
              </Link>
              <Link href="/admin/payments/refunds">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Manage Refunds
                </Button>
              </Link>
              <Link href="/admin/payments/disputes">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Dispute Resolution
                </Button>
              </Link>
            </div>
          </div>

          {/* System Settings */}
          <div className="rounded-lg border border-yellow-300 bg-white p-8">
            <div className="mb-6 flex items-center gap-3">
              <Settings className="h-6 w-6 text-[#001a4d]" />
              <h2 className="text-2xl font-bold text-[#001a4d]">System Settings</h2>
            </div>
            <p className="mb-6 text-gray-700">
              Configure platform settings, manage integrations, and handle system maintenance tasks.
            </p>
            <div className="space-y-2">
              <Link href="/admin/settings">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Platform Settings
                </Button>
              </Link>
              <Link href="/admin/settings/integrations">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  Manage Integrations
                </Button>
              </Link>
              <Link href="/admin/settings/maintenance">
                <Button variant="outline" className="w-full justify-start border-[#001a4d] text-[#001a4d]">
                  System Maintenance
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-12 rounded-lg border border-yellow-300 bg-white p-8">
          <h2 className="mb-6 text-2xl font-bold text-[#001a4d]">Recent Platform Activity</h2>
          <div className="space-y-4">
            {[
              { type: 'user', message: 'New coach registered: Ahmed Hassan', time: '2 hours ago' },
              { type: 'program', message: 'New program submitted for approval: "Goalkeeper Mastery"', time: '5 hours ago' },
              { type: 'payment', message: 'Payment processed: $199.00', time: '6 hours ago' },
              { type: 'user', message: '150 players enrolled in "Striker Techniques"', time: '1 day ago' },
              { type: 'program', message: 'Program flagged: Quality issues reported', time: '1 day ago' },
            ].map((activity, index) => (
              <div key={index} className="border-l-4 border-yellow-300 pl-4 py-2">
                <p className="font-medium text-[#001a4d]">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="rounded-lg border border-yellow-300 bg-blue-50 p-8">
          <h3 className="mb-4 text-lg font-bold text-[#001a4d]">System Health</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">API Performance</span>
              <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                ✓ Healthy
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Database Status</span>
              <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                ✓ Healthy
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Payment Gateway</span>
              <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                ✓ Healthy
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Email Service</span>
              <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">
                ⚠ Minor Issues
              </span>
            </div>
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
