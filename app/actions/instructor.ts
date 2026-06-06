'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { courses, studentEnrollments, courseReviews, instructorProfiles } from '@/lib/db/schema'
import { and, eq, desc } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

/**
 * Get the current coach/instructor ID from session
 */
async function getCoachId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

/**
 * Get coach's profile information
 */
export async function getCoachProfile() {
  const coachId = await getCoachId()
  const profile = await db.select().from(instructorProfiles).where(eq(instructorProfiles.userId, coachId))
  return profile[0] || null
}

/**
 * Get all training programs created by the coach
 */
export async function getCoachCourses() {
  const coachId = await getCoachId()
  const coachCourses = await db
    .select({
      id: courses.id,
      title: courses.title,
      slug: courses.slug,
      category: courses.category,
      level: courses.level,
      price: courses.price,
      status: courses.status,
      rating: courses.rating,
      studentCount: courses.studentCount,
      createdAt: courses.createdAt,
      updatedAt: courses.updatedAt,
    })
    .from(courses)
    .where(eq(courses.instructorId, coachId))
    .orderBy(desc(courses.updatedAt))

  return coachCourses
}

/**
 * Get enrollment statistics for a specific course
 */
export async function getCourseEnrollments(courseId: number) {
  const coachId = await getCoachId()

  // Verify coach owns this course
  const course = await db.select().from(courses).where(eq(courses.id, courseId))
  if (!course[0] || course[0].instructorId !== coachId) {
    throw new Error('Unauthorized')
  }

  const enrollments = await db
    .select({
      id: studentEnrollments.id,
      userId: studentEnrollments.userId,
      status: studentEnrollments.status,
      progress: studentEnrollments.progress,
      enrolledAt: studentEnrollments.enrolledAt,
      completedAt: studentEnrollments.completedAt,
      lastAccessedAt: studentEnrollments.lastAccessedAt,
    })
    .from(studentEnrollments)
    .where(eq(studentEnrollments.courseId, courseId))
    .orderBy(desc(studentEnrollments.enrolledAt))

  return enrollments
}

/**
 * Get reviews for coach's courses
 */
export async function getCoachReviews() {
  const coachId = await getCoachId()

  // Get all reviews for courses taught by this coach
  const reviews = await db
    .select({
      id: courseReviews.id,
      courseId: courseReviews.courseId,
      rating: courseReviews.rating,
      title: courseReviews.title,
      comment: courseReviews.comment,
      helpful: courseReviews.helpful,
      createdAt: courseReviews.createdAt,
      courseTitle: courses.title,
    })
    .from(courseReviews)
    .innerJoin(courses, eq(courseReviews.courseId, courses.id))
    .where(eq(courses.instructorId, coachId))
    .orderBy(desc(courseReviews.createdAt))

  return reviews
}

/**
 * Update coach profile information
 */
export async function updateCoachProfile(data: {
  bio?: string
  expertise?: string
  avatar?: string
  verified?: boolean
}) {
  const coachId = await getCoachId()

  await db
    .update(instructorProfiles)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(instructorProfiles.userId, coachId))

  revalidatePath('/instructor')
}

/**
 * Update course details
 */
export async function updateCourse(
  courseId: number,
  data: {
    title?: string
    description?: string
    price?: string
    status?: string
    category?: string
    level?: string
  }
) {
  const coachId = await getCoachId()

  // Verify ownership
  const course = await db.select().from(courses).where(eq(courses.id, courseId))
  if (!course[0] || course[0].instructorId !== coachId) {
    throw new Error('Unauthorized')
  }

  await db
    .update(courses)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(courses.id, courseId))

  revalidatePath('/instructor')
}
