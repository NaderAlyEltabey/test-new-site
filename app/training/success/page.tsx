'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle, Loader } from 'lucide-react'
import { handlePaymentSuccess } from '@/app/actions/payments'

function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [courseTitle, setCourseTitle] = useState('')

  useEffect(() => {
    const processPayment = async () => {
      if (!sessionId) {
        setStatus('error')
        return
      }

      try {
        const result = await handlePaymentSuccess(sessionId)
        setCourseTitle(result.courseTitle)
        setStatus('success')
      } catch (error) {
        console.error('Error processing payment:', error)
        setStatus('error')
      }
    }

    processPayment()
  }, [sessionId])

  return (
    <div className="rounded-lg border border-yellow-300 bg-white p-8 text-center shadow-lg">
      {status === 'loading' && (
        <>
          <Loader className="mx-auto mb-4 h-12 w-12 animate-spin text-[#001a4d]" />
          <h1 className="mb-2 text-2xl font-bold text-[#001a4d]">Processing Payment</h1>
          <p className="text-gray-600">Please wait while we confirm your enrollment...</p>
        </>
      )}

      {status === 'success' && (
        <>
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
          <h1 className="mb-2 text-3xl font-bold text-green-600">Enrollment Successful!</h1>
          <p className="mb-6 text-gray-700">
            Welcome to the {courseTitle} program! Your training journey has begun.
          </p>

          <div className="mb-8 space-y-3 rounded-lg bg-blue-50 p-6 text-left">
            <h2 className="font-semibold text-[#001a4d]">What's Next?</h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Check your email for course access details</li>
              <li>✓ Download the mobile app (optional)</li>
              <li>✓ Join the player community forum</li>
              <li>✓ Schedule your first coaching session</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Link href="/dashboard">
              <Button className="w-full bg-[#001a4d] hover:bg-[#0a2654]">
                Go to Your Dashboard
              </Button>
            </Link>
            <Link href="/training">
              <Button variant="outline" className="w-full border-[#001a4d] text-[#001a4d]">
                Explore Other Programs
              </Button>
            </Link>
          </div>

          <div className="mt-6 border-t border-yellow-300 pt-6">
            <p className="mb-3 text-sm font-semibold text-[#001a4d]">Have questions?</p>
            <Link href="/contact">
              <Button variant="outline" className="w-full border-[#001a4d] text-[#001a4d]">
                Contact Support
              </Button>
            </Link>
          </div>
        </>
      )}

      {status === 'error' && (
        <>
          <div className="mb-4 h-16 w-16 rounded-full bg-red-100 p-4 text-red-600 flex items-center justify-center mx-auto">
            <span className="text-2xl">✕</span>
          </div>
          <h1 className="mb-2 text-2xl font-bold text-red-600">Payment Processing Failed</h1>
          <p className="mb-6 text-gray-600">
            We encountered an error while processing your enrollment. Please try again or contact support.
          </p>

          <div className="space-y-3">
            <Link href="/training">
              <Button className="w-full bg-[#001a4d] hover:bg-[#0a2654]">
                Try Again
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="w-full border-[#001a4d] text-[#001a4d]">
                Contact Support
              </Button>
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <Suspense fallback={
          <div className="rounded-lg border border-yellow-300 bg-white p-8 text-center shadow-lg">
            <Loader className="mx-auto mb-4 h-12 w-12 animate-spin text-[#001a4d]" />
            <h1 className="mb-2 text-2xl font-bold text-[#001a4d]">Loading</h1>
            <p className="text-gray-600">Loading payment details...</p>
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </div>
    </div>
  )
}
