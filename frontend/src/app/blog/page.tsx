import Link from 'next/link';
import { getBlogPosts } from '@/utils/mdx';
import { FileText, Calendar, User, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | DocAgent - PDF Tips and Tricks',
  description: 'Read the latest guides, tips, and tutorials on how to manage, edit, and secure your PDF documents effectively.',
};

export default function BlogListingPage() {
  const posts = getBlogPosts();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <FileText className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">DocAgent Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Expert guides, tutorials, and insights on mastering your digital documents.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="-mt-20 px-4 mb-24">
        <div className="max-w-6xl mx-auto">
          {posts.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-100">
              <p className="text-gray-500 text-lg">No blog posts found. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <article key={post.slug} className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col group">
                  <div className="p-8 flex flex-col h-full">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    
                    {/* Excerpt */}
                    <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                      {post.description}
                    </p>
                    
                    {/* Meta & CTA */}
                    <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      
                      <Link 
                        href={`/blog/${post.slug}`}
                        className="flex items-center gap-1 text-blue-600 font-bold hover:text-blue-800 transition-colors"
                      >
                        Read Post <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
