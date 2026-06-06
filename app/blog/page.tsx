import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { fetchBlogPosts } from '@/lib/sanity'
import { format } from 'date-fns'

export default async function BlogPage() {
  const posts = await fetchBlogPosts()

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-yellow-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-lg font-bold text-[#001a4d]">
              ⚽ Hadaf Pro Academy
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/training">
                <Button variant="outline" size="sm" className="border-[#001a4d] text-[#001a4d]">
                  Training Programs
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button size="sm" className="bg-[#001a4d] hover:bg-[#0a2654]">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="border-b border-yellow-300 bg-[#001a4d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white">Football Academy Blog</h1>
          <p className="text-lg text-yellow-100">Expert insights, training tips, and football development strategies</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {posts && posts.length > 0 ? (
          <>
            {/* Featured Post */}
            {posts[0] && (
              <div className="mb-12 overflow-hidden rounded-lg border-2 border-yellow-300 bg-white">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="h-64 bg-gradient-to-br from-[#001a4d] to-[#0a2654] md:h-96" />
                  <div className="flex flex-col justify-center p-8">
                    <div className="mb-3 inline-flex w-fit rounded-full bg-yellow-100 px-3 py-1">
                      <span className="text-xs font-semibold text-[#001a4d]">{posts[0].category || 'Training'}</span>
                    </div>
                    <h2 className="mb-3 text-3xl font-bold text-[#001a4d]">{posts[0].title}</h2>
                    <p className="mb-4 text-gray-700">{posts[0].excerpt}</p>
                    <div className="mb-6 flex items-center gap-4 text-sm text-gray-600">
                      <span>{posts[0].author?.name || 'Coach'}</span>
                      <span>
                        {posts[0].publishedAt ? format(new Date(posts[0].publishedAt), 'MMM dd, yyyy') : ''}
                      </span>
                    </div>
                    <Link href={`/blog/${posts[0].slug?.current || ''}`}>
                      <Button className="w-fit bg-[#001a4d] hover:bg-[#0a2654]">Read Full Article</Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Blog Posts Grid */}
            <div className="mb-12">
              <h2 className="mb-8 text-2xl font-bold text-[#001a4d]">Latest Articles</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.slice(1).map((post) => (
                  <Link
                    key={post._id}
                    href={`/blog/${post.slug?.current || ''}`}
                    className="group overflow-hidden rounded-lg border border-yellow-300 bg-white transition hover:shadow-lg"
                  >
                    <div className="h-48 bg-gradient-to-br from-[#001a4d] to-[#0a2654] group-hover:scale-105 transition-transform" />
                    <div className="p-6">
                      <div className="mb-2 inline-flex rounded-full bg-yellow-100 px-2 py-1">
                        <span className="text-xs font-semibold text-[#001a4d]">{post.category || 'Training'}</span>
                      </div>
                      <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-[#001a4d] group-hover:text-yellow-600">
                        {post.title}
                      </h3>
                      <p className="mb-4 line-clamp-2 text-sm text-gray-600">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{post.author?.name || 'Coach'}</span>
                        <span>{post.publishedAt ? format(new Date(post.publishedAt), 'MMM dd') : ''}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-yellow-300 bg-blue-50 p-12 text-center">
            <p className="text-lg text-gray-700">No blog posts available yet. Check back soon!</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="rounded-lg border-2 border-yellow-300 bg-[#001a4d] p-8 text-white">
          <h2 className="mb-4 text-2xl font-bold">Subscribe to Our Newsletter</h2>
          <p className="mb-6 text-yellow-100">Get weekly training tips and updates delivered to your inbox.</p>
          <form className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-500"
              required
            />
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-[#001a4d]">Subscribe</Button>
          </form>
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
