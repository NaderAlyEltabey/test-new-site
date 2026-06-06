'use server'

import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { studentEnrollments, courses, studentProgress, lessons, certificates } from '@/lib/db/schema'
import { and, desc, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'

/**
 * Resolve the current user id from the Better Auth session.
 * Every server action that touches user data MUST go through this helper
 * — it is the only thing standing between one user and another's rows.
 */
async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

// Dashboard actions for student/player management

export async function getPlayerEnrollments() {
  const userId = await getUserId()
  const enrollments = await db
    .select({
      id: studentEnrollments.id,
      courseId: studentEnrollments.courseId,
      title: courses.title,
      status: studentEnrollments.status,
      progress: studentEnrollments.progress,
      enrolledAt: studentEnrollments.enrolledAt,
      completedAt: studentEnrollments.completedAt,
      coursePrice: courses.price,
      courseCategory: courses.category,
      courseLevel: courses.level,
    })
    .from(studentEnrollments)
    .innerJoin(courses, eq(studentEnrollments.courseId, courses.id))
    .where(eq(studentEnrollments.userId, userId))
    .orderBy(desc(studentEnrollments.enrolledAt))

  return enrollments
}

export async function getTrainingProgress(courseId: number) {
  const userId = await getUserId()
  const progress = await db
    .select({
      id: studentProgress.id,
      lessonId: studentProgress.lessonId,
      lessonTitle: lessons.title,
      completed: studentProgress.completed,
      watched: studentProgress.watched,
      watchedDuration: studentProgress.watchedDuration,
      quizScore: studentProgress.quizScore,
      completedAt: studentProgress.completedAt,
    })
    .from(studentProgress)
    .leftJoin(lessons, eq(studentProgress.lessonId, lessons.id))
    .where(and(eq(studentProgress.userId, userId), eq(studentProgress.courseId, courseId)))
    .orderBy(desc(studentProgress.completedAt))

  return progress
}

export async function getPlayerCertificates() {
  const userId = await getUserId()
  const certs = await db
    .select({
      id: certificates.id,
      certificateNumber: certificates.certificateNumber,
      courseId: certificates.courseId,
      courseTitle: courses.title,
      issuedAt: certificates.issuedAt,
      expiresAt: certificates.expiresAt,
      downloadUrl: certificates.downloadUrl,
    })
    .from(certificates)
    .leftJoin(courses, eq(certificates.courseId, courses.id))
    .where(eq(certificates.userId, userId))
    .orderBy(desc(certificates.issuedAt))

  return certs
}

export async function updateEnrollmentProgress(enrollmentId: number, progress: number) {
  const userId = await getUserId()
  await db
    .update(studentEnrollments)
    .set({ progress, lastAccessedAt: new Date() })
    .where(and(eq(studentEnrollments.id, enrollmentId), eq(studentEnrollments.userId, userId)))
  revalidatePath('/dashboard')
}

export async function markLessonComplete(lessonId: number, courseId: number) {
  const userId = await getUserId()
  await db
    .update(studentProgress)
    .set({ completed: true, completedAt: new Date() })
    .where(
      and(
        eq(studentProgress.userId, userId),
        eq(studentProgress.lessonId, lessonId),
        eq(studentProgress.courseId, courseId)
      )
    )
  revalidatePath('/dashboard')
}
