import { Metadata } from 'next';
import { Shield, Zap, Users, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - DocAgent | Complete PDF Toolkit',
  description: 'Learn about DocAgent, our mission, and why millions of users trust our PDF tools for their document processing needs.',
};

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            About DocAgent
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Empowering individuals and businesses to manage their documents efficiently, securely, and completely free.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 prose prose-lg prose-blue max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            At DocAgent, we believe that managing digital documents shouldn't require expensive software subscriptions, complex installations, or compromised privacy. Our mission is to provide a premium, accessible, and highly secure suite of PDF tools that anyone can use directly from their browser.
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">The DocAgent Difference</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 not-prose">
            <div className="flex gap-4">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Privacy First</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Your files are your business. We automatically delete all uploaded and processed files from our servers within one hour. No data is stored, shared, or analyzed.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-green-100 text-green-600 p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">Lightning Fast</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Powered by state-of-the-art cloud infrastructure, our processing engine handles complex document merges, compressions, and conversions in seconds.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-purple-100 text-purple-600 p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">User Centric</h3>
                <p className="text-gray-600 text-sm leading-relaxed">We design our tools with simplicity in mind. Whether you are a student, freelancer, or corporate professional, our interface is intuitive and distraction-free.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-orange-100 text-orange-600 p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">100% Free</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Core features should be accessible to everyone. DocAgent provides robust tools entirely free of charge, supported by unobtrusive advertisements.</p>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed">
            DocAgent was founded by a team of software engineers and UI/UX designers who were frustrated by the lack of genuinely good, free PDF tools available online. Most alternatives were either littered with spam, secretly stole user data, or severely limited functionality behind paywalls. We built DocAgent to be the solution we ourselves wanted to use.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Today, our platform handles thousands of documents daily, helping individuals across the globe work more efficiently.
          </p>
        </div>
      </div>
    </div>
  );
}
