import { notFound } from 'next/navigation';
import { getBlogPostBySlug, getBlogPosts } from '@/utils/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Calendar, User, ArrowLeft, Clock } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static parameters for all blog posts at build time
export function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Generate dynamic SEO metadata based on the post
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.meta.title} | DocAgent Blog`,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: 'article',
      publishedTime: post.meta.date,
      authors: [post.meta.author],
      tags: post.meta.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Rough estimate of reading time (200 words per min)
  const wordCount = post.content.split(/\s+/g).length;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Article Header */}
      <section className="bg-white border-b border-gray-200 pt-24 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {post.meta.tags.map((tag) => (
              <span key={tag} className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-8">
            {post.meta.title}
          </h1>
          
          <p className="text-xl text-gray-500 mb-8 leading-relaxed">
            {post.meta.description}
          </p>
          
          <div className="flex items-center gap-6 text-sm text-gray-500 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <span className="font-medium text-gray-700">{post.meta.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{new Date(post.meta.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="px-4 mt-16">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg md:prose-xl prose-blue max-w-none">
            {/* The MDXRemote component renders the markdown string into React components */}
            <MDXRemote source={post.content} />
          </article>
        </div>
      </section>
      
      {/* Call to Action Footer */}
      <section className="px-4 mt-24">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl p-10 md:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Manage Your PDFs Like a Pro</h2>
            <p className="text-blue-100 mb-8 text-lg max-w-xl mx-auto">
              DocAgent offers a suite of free, secure, and blazing-fast tools to merge, split, compress, and secure your documents.
            </p>
            <Link 
              href="/"
              className="inline-block bg-white text-blue-900 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
            >
              Explore Free PDF Tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
