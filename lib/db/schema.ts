import { pgTable, text, timestamp, boolean, serial, decimal, varchar, integer, json } from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- App tables ------------------------------------------------------------
// Add your app tables below. Always include a plain `userId` column so queries
// can be scoped per user — the security model depends on this column existing,
// not on a foreign key. Do NOT add a foreign key constraint
// (`.references(() => user.id, ...)`) unless the user explicitly asks for
// foreign keys or referential integrity; FK constraints make iterating on the
// schema harder.
//
// Example:
//
// import { serial } from "drizzle-orm/pg-core"
//
// export const todos = pgTable("todos", {
//   id: serial("id").primaryKey(),
//   userId: text("userId").notNull(),
//   title: text("title").notNull(),
//   completed: boolean("completed").notNull().default(false),
//   createdAt: timestamp("createdAt").notNull().defaultNow(),
// })
//
// If the user asks for foreign keys, add the reference back in:
//   userId: text("userId")
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),

// --- Hadaf Pro Academy Football Training Tables ---

export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description').notNull(),
  content: text('content'),
  image: text('image'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  instructorId: text('instructorId').notNull(),
  status: varchar('status', { length: 50 }).notNull().default('draft'), // draft, published, archived
  category: varchar('category', { length: 100 }), // Attacking, Defending, Midfield, Goalkeeping, Fitness, Tactics
  level: varchar('level', { length: 50 }), // Beginner, Intermediate, Advanced, Professional
  rating: decimal('rating', { precision: 3, scale: 1 }).default('0'),
  studentCount: integer('studentCount').default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const courseModules = pgTable('course_modules', {
  id: serial('id').primaryKey(),
  courseId: integer('courseId').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  order: integer('order').notNull(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const lessons = pgTable('lessons', {
  id: serial('id').primaryKey(),
  moduleId: integer('moduleId').notNull(),
  courseId: integer('courseId').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  videoUrl: text('videoUrl'), // Training demonstration or coaching video
  duration: integer('duration'), // in seconds
  content: text('content'), // Training notes and instructions
  order: integer('order').notNull(),
  isPreview: boolean('isPreview').default(false),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const courseMaterials = pgTable('course_materials', {
  id: serial('id').primaryKey(),
  lessonId: integer('lessonId').notNull(),
  courseId: integer('courseId').notNull(),
  title: text('title').notNull(),
  fileUrl: text('fileUrl').notNull(),
  fileType: varchar('fileType', { length: 50 }), // pdf, video, drills, tactics, etc
  fileSize: integer('fileSize'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const studentEnrollments = pgTable('student_enrollments', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  courseId: integer('courseId').notNull(),
  status: varchar('status', { length: 50 }).notNull().default('active'), // active, completed, paused
  progress: integer('progress').default(0), // percentage of training completed
  enrolledAt: timestamp('enrolledAt').notNull().defaultNow(),
  completedAt: timestamp('completedAt'),
  lastAccessedAt: timestamp('lastAccessedAt'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const studentProgress = pgTable('student_progress', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  lessonId: integer('lessonId').notNull(),
  courseId: integer('courseId').notNull(),
  completed: boolean('completed').default(false),
  watched: boolean('watched').default(false),
  watchedDuration: integer('watchedDuration').default(0), // in seconds
  quizScore: integer('quizScore'), // performance assessment score
  completedAt: timestamp('completedAt'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const instructorProfiles = pgTable('instructor_profiles', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull().unique(),
  bio: text('bio'), // Coach biography and experience
  expertise: text('expertise'), // Specialization areas (Striking, Defense, etc)
  avatar: text('avatar'), // Coach photo
  socialLinks: json('socialLinks'), // Coach social media profiles
  verified: boolean('verified').default(false), // Verified coach badge
  totalStudents: integer('totalStudents').default(0),
  totalEarnings: decimal('totalEarnings', { precision: 15, scale: 2 }).default('0'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const certificates = pgTable('certificates', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  courseId: integer('courseId').notNull(),
  certificateNumber: varchar('certificateNumber', { length: 100 }).notNull().unique(),
  issuedAt: timestamp('issuedAt').notNull().defaultNow(),
  expiresAt: timestamp('expiresAt'), // Certificate validity period
  downloadUrl: text('downloadUrl'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const courseReviews = pgTable('course_reviews', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  courseId: integer('courseId').notNull(),
  rating: integer('rating').notNull(), // 1-5 stars
  title: text('title'),
  comment: text('comment'),
  helpful: integer('helpful').default(0),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  courseId: integer('courseId').notNull(),
  stripePaymentIntentId: text('stripePaymentIntentId'),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 10 }).default('USD'),
  status: varchar('status', { length: 50 }).notNull(), // succeeded, pending, failed, refunded
  invoiceUrl: text('invoiceUrl'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const wishlist = pgTable('wishlist', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  courseId: integer('courseId').notNull(), // Training program wishlist
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})
