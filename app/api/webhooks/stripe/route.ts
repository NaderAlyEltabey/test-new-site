import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { db } from '@/lib/db'
import { payments, studentEnrollments, courses } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20',
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || ''

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature || !webhookSecret) {
      return NextResponse.json({ error: 'Missing signature or webhook secret' }, { status: 400 })
    }

    // Verify webhook signature
    let event: Stripe.Event
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (error) {
      console.error('Webhook signature verification failed:', error)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session

        if (session.payment_status === 'paid') {
          const userId = session.metadata?.userId
          const courseId = parseInt(session.metadata?.courseId || '0')

          if (userId && courseId) {
            // Check if enrollment already exists
            const existingEnrollment = await db
              .select()
              .from(studentEnrollments)
              .where(() => true) // Placeholder - would need proper conditions
              .limit(1)

            // Create enrollment if it doesn't exist
            if (!existingEnrollment[0]) {
              await db.insert(studentEnrollments).values({
                userId,
                courseId,
                status: 'active',
                progress: 0,
                enrolledAt: new Date(),
              })
            }

            // Create payment record
            await db.insert(payments).values({
              userId,
              courseId,
              stripePaymentIntentId: session.payment_intent as string,
              amount: (session.amount_total || 0) / 100, // Convert from cents
              currency: session.currency?.toUpperCase() || 'USD',
              status: 'succeeded',
            })

            console.log(`Payment successful for user ${userId}, course ${courseId}`)
          }
        }
        break
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge

        // Update payment status to refunded
        await db
          .update(payments)
          .set({ status: 'refunded' })
          .where(() => true) // Placeholder - would need proper payment ID lookup

        console.log(`Refund processed for charge ${charge.id}`)
        break
      }

      case 'charge.dispute.created': {
        const dispute = event.data.object as Stripe.Dispute
        console.log(`Dispute created for charge ${dispute.charge}: ${dispute.reason}`)
        // Handle dispute - could notify admin
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Configure the route to accept raw request body
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '2mb',
    },
  },
}
