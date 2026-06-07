'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { payments, studentEnrollments, courses } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2026-05-27.dahlia',
})

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

/**
 * Create a Stripe Checkout session for a training program
 */
export async function createCheckoutSession(courseId: number, origin: string) {
  const userId = await getUserId()

  // Get course details
  const course = await db.select().from(courses).where(eq(courses.id, courseId))
  if (!course[0]) {
    throw new Error('Course not found')
  }

  // Check if already enrolled
  const existing = await db
    .select()
    .from(studentEnrollments)
    .where(and(eq(studentEnrollments.userId, userId), eq(studentEnrollments.courseId, courseId)))

  if (existing[0]) {
    throw new Error('Already enrolled in this course')
  }

  // Create Stripe checkout session
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: course[0].title,
            description: course[0].description || '',
            images: course[0].image ? [course[0].image] : [],
          },
          unit_amount: Math.round(Number(course[0].price) * 100), // Convert to cents
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/training/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/training/${course[0].slug}`,
    metadata: {
      userId,
      courseId: course[0].id.toString(),
      courseTitle: course[0].title,
    },
  })

  return { sessionId: checkoutSession.id, url: checkoutSession.url }
}

/**
 * Handle successful payment and create enrollment
 */
export async function handlePaymentSuccess(sessionId: string) {
  const userId = await getUserId()

  try {
    // Retrieve the session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      throw new Error('Payment not completed')
    }

    const courseId = parseInt(session.metadata?.courseId || '0')
    const courseTitle = session.metadata?.courseTitle || 'Training Program'

    // Create enrollment record
    await db.insert(studentEnrollments).values({
      userId,
      courseId,
      status: 'active',
      progress: 0,
      enrolledAt: new Date(),
    })

    // Create payment record
    await db.insert(payments).values({
      userId,
      courseId,
      stripePaymentIntentId: session.payment_intent as string,
      amount: ((session.amount_total || 0) / 100).toFixed(2), // Convert from cents and pass as string
      currency: session.currency || 'USD',
      status: 'succeeded',
    })

    revalidatePath('/dashboard')
    revalidatePath('/training')

    return { success: true, courseTitle }
  } catch (error) {
    console.error('Payment handling error:', error)
    throw error
  }
}

/**
 * Process refund
 */
export async function processRefund(enrollmentId: number) {
  const userId = await getUserId()

  // Get enrollment and verify ownership
  const enrollment = await db
    .select()
    .from(studentEnrollments)
    .where(and(eq(studentEnrollments.id, enrollmentId), eq(studentEnrollments.userId, userId)))

  if (!enrollment[0]) {
    throw new Error('Enrollment not found')
  }

  // Get associated payment
  const payment = await db
    .select()
    .from(payments)
    .where(
      and(eq(payments.userId, userId), eq(payments.courseId, enrollment[0].courseId))
    )

  if (!payment[0]) {
    throw new Error('Payment record not found')
  }

  // Process refund with Stripe
  if (payment[0].stripePaymentIntentId) {
    await stripe.refunds.create({
      payment_intent: payment[0].stripePaymentIntentId,
    })
  }

  // Update records
  await db
    .update(studentEnrollments)
    .set({ status: 'dropped' })
    .where(eq(studentEnrollments.id, enrollmentId))

  await db
    .update(payments)
    .set({ status: 'refunded' })
    .where(eq(payments.id, payment[0].id))

  revalidatePath('/dashboard')

  return { success: true }
}
