import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = '2024-01-01'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Use CDN for faster responses
  token: process.env.SANITY_API_TOKEN, // Required for mutations
})

// Image URL builder for Sanity images
const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// GROQ queries for fetching content
export const queries = {
  // Get all blog posts
  allBlogPosts: `*[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    body,
    image,
    author -> {
      name,
      bio,
      image
    },
    publishedAt,
    category
  }`,

  // Get a single blog post
  blogPostBySlug: (slug: string) => `*[_type == "blogPost" && slug.current == "${slug}"] {
    _id,
    title,
    slug,
    excerpt,
    body,
    image,
    author -> {
      name,
      bio,
      image
    },
    publishedAt,
    category
  }[0]`,

  // Get all course modules
  allModules: `*[_type == "courseModule"] | order(order asc) {
    _id,
    title,
    description,
    order,
    courseId,
    lessons[] -> {
      _id,
      title,
      description,
      videoUrl,
      duration,
      content,
      order
    }
  }`,

  // Get all lessons
  allLessons: `*[_type == "lesson"] | order(order asc) {
    _id,
    title,
    description,
    videoUrl,
    duration,
    content,
    materials[] -> {
      _id,
      title,
      fileUrl,
      fileType
    },
    order
  }`,

  // Get coaching resources
  coachingResources: `*[_type == "coachingResource"] | order(category asc) {
    _id,
    title,
    category,
    description,
    content,
    image,
    downloadUrl
  }`,

  // Get FAQ items
  faqItems: `*[_type == "faq"] | order(category asc, order asc) {
    _id,
    question,
    answer,
    category
  }`,

  // Get testimonials
  testimonials: `*[_type == "testimonial"] | order(publishedAt desc) {
    _id,
    quote,
    author,
    position,
    image,
    videoUrl,
    publishedAt
  }`,

  // Get site settings
  siteSettings: `*[_type == "settings"][0] {
    siteName,
    description,
    contactEmail,
    supportPhone,
    socialLinks,
    brandColor,
    logo
  }`,
}

// Type definitions for Sanity documents
export interface BlogPost {
  _id: string
  title: string
  slug: { current: string }
  excerpt: string
  body: string
  image: {
    asset: {
      _ref: string
      _type: string
    }
  }
  author: {
    name: string
    bio: string
    image: any
  }
  publishedAt: string
  category: string
}

export interface CourseModule {
  _id: string
  title: string
  description: string
  order: number
  courseId: number
  lessons: Lesson[]
}

export interface Lesson {
  _id: string
  title: string
  description: string
  videoUrl: string
  duration: number
  content: string
  materials: LessonMaterial[]
  order: number
}

export interface LessonMaterial {
  _id: string
  title: string
  fileUrl: string
  fileType: string
}

export interface CoachingResource {
  _id: string
  title: string
  category: string
  description: string
  content: string
  image: any
  downloadUrl?: string
}

export interface FAQ {
  _id: string
  question: string
  answer: string
  category: string
}

export interface Testimonial {
  _id: string
  quote: string
  author: string
  position: string
  image: any
  videoUrl?: string
  publishedAt: string
}

// Fetch functions
export async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    return await client.fetch(queries.allBlogPosts)
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    return await client.fetch(queries.blogPostBySlug(slug))
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}

export async function fetchCourseModules(): Promise<CourseModule[]> {
  try {
    return await client.fetch(queries.allModules)
  } catch (error) {
    console.error('Error fetching course modules:', error)
    return []
  }
}

export async function fetchLessons(): Promise<Lesson[]> {
  try {
    return await client.fetch(queries.allLessons)
  } catch (error) {
    console.error('Error fetching lessons:', error)
    return []
  }
}

export async function fetchCoachingResources(): Promise<CoachingResource[]> {
  try {
    return await client.fetch(queries.coachingResources)
  } catch (error) {
    console.error('Error fetching coaching resources:', error)
    return []
  }
}

export async function fetchFAQ(): Promise<FAQ[]> {
  try {
    return await client.fetch(queries.faqItems)
  } catch (error) {
    console.error('Error fetching FAQ:', error)
    return []
  }
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  try {
    return await client.fetch(queries.testimonials)
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return []
  }
}
