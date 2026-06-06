'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar, User, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: '10 Skills Every Professional Should Master in 2026',
      excerpt: 'Discover the essential skills that will make you invaluable in the modern workplace and how to develop them.',
      author: 'Sarah Johnson',
      date: 'Jun 5, 2026',
      category: 'Career Development',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'The Future of Remote Work and Skill Development',
      excerpt: 'Explore how remote work is changing the way professionals learn and develop new competencies.',
      author: 'Alex Chen',
      date: 'Jun 2, 2026',
      category: 'Trends',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'Mastering Data Literacy: A Complete Beginner\'s Guide',
      excerpt: 'Learn why data literacy is crucial and how you can start understanding data in your organization.',
      author: 'Emma Wilson',
      date: 'May 30, 2026',
      category: 'Technology',
      readTime: '8 min read',
    },
    {
      id: 4,
      title: 'Leadership in the Digital Age',
      excerpt: 'Understand how leadership styles are evolving in response to digital transformation.',
      author: 'Michael Brown',
      date: 'May 28, 2026',
      category: 'Leadership',
      readTime: '6 min read',
    },
    {
      id: 5,
      title: 'Building a Personal Brand That Gets Results',
      excerpt: 'Your personal brand is more important than ever. Learn how to build one that opens doors.',
      author: 'Lisa Chen',
      date: 'May 25, 2026',
      category: 'Career Development',
      readTime: '5 min read',
    },
    {
      id: 6,
      title: 'The Art of Effective Communication',
      excerpt: 'Master the communication skills that will transform your professional relationships.',
      author: 'David Martinez',
      date: 'May 22, 2026',
      category: 'Soft Skills',
      readTime: '6 min read',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-slate-900">Hadaf Pro Blog</h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Stay updated with insights on career development, professional growth, and industry trends.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article key={article.id} className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg">
              <div className="mb-4 h-40 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100" />
              <div className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 w-fit">
                {article.category}
              </div>
              <h2 className="mb-3 text-xl font-semibold text-slate-900">{article.title}</h2>
              <p className="mb-4 flex-grow text-slate-600">{article.excerpt}</p>
              <div className="mb-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                  <span>{article.readTime}</span>
                </div>
              </div>
              <Link href={`/blog/${article.id}`}>
                <Button variant="outline" className="w-full gap-2">
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
