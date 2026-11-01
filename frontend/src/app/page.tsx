import Link from 'next/link';
import { FileText, FileDown, FileUp, Scissors, Search, Shield, Zap, Lock, Settings } from 'lucide-react';

const tools = [
  { name: 'Merge PDF', description: 'Combine multiple PDFs into one unified document.', icon: FileText, href: '/tools/merge-pdf', color: 'bg-blue-100 text-blue-600' },
  { name: 'Split PDF', description: 'Extract pages or split a PDF into multiple files.', icon: Scissors, href: '/tools/split-pdf', color: 'bg-purple-100 text-purple-600' },
  { name: 'Compress PDF', description: 'Reduce file size without losing quality.', icon: FileDown, href: '/tools/compress-pdf', color: 'bg-green-100 text-green-600' },
  { name: 'PDF to Word', description: 'Convert PDF files to editable Word documents.', icon: FileText, href: '/tools/pdf-to-word', color: 'bg-indigo-100 text-indigo-600' },
  { name: 'Word to PDF', description: 'Convert Word documents to PDF easily.', icon: FileUp, href: '/tools/word-to-pdf', color: 'bg-sky-100 text-sky-600' },
  { name: 'JPG to PDF', description: 'Convert images to a single PDF document.', icon: FileText, href: '/tools/jpg-to-pdf', color: 'bg-orange-100 text-orange-600' },
  { name: 'PDF to JPG', description: 'Extract images from your PDF or convert each page.', icon: FileDown, href: '/tools/pdf-to-jpg', color: 'bg-rose-100 text-rose-600' },
  { name: 'Rotate PDF', description: 'Rotate pages in your PDF document.', icon: Settings, href: '/tools/rotate-pdf', color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Protect PDF', description: 'Add a password and encrypt your PDF file.', icon: Lock, href: '/tools/protect-pdf', color: 'bg-red-100 text-red-600' },
  { name: 'Unlock PDF', description: 'Remove password protection from PDF files.', icon: Shield, href: '/tools/unlock-pdf', color: 'bg-teal-100 text-teal-600' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50/50 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
            All PDF Tools in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">One Place</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
            Every tool you need to work with PDFs in one place. Fast, secure, and completely free.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 md:py-5 border-2 border-transparent bg-white rounded-2xl text-lg shadow-xl shadow-blue-900/5 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
              placeholder="Search for a tool (e.g. Merge PDF)..."
            />
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Popular PDF Tools</h2>
            <p className="mt-4 text-gray-600">Choose from our most used tools to manipulate your PDF files.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <Link 
                key={tool.name} 
                href={tool.href}
                className="group p-8 rounded-3xl bg-white border border-gray-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${tool.color} group-hover:scale-110 transition-transform duration-300`}>
                  <tool.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tool.name}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">100% Secure</h3>
              <p className="text-gray-600">All files are processed securely and deleted automatically after 1 hour for your privacy.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Lightning Fast</h3>
              <p className="text-gray-600">Our powerful cloud servers process your documents in seconds, not minutes.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-6">
                <Settings className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy to Use</h3>
              <p className="text-gray-600">No installation or registration required. Just drag and drop your files to start.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Section (Crucial for AdSense Approval & "High Value Content") */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">The Ultimate Online PDF Toolkit: Manage Documents with Ease</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            In our increasingly digital world, dealing with documents is a daily reality for students, professionals, and businesses alike. The Portable Document Format (PDF) is the universal standard for sharing and archiving files because it preserves formatting across all devices. However, manipulating PDFs—whether you need to merge multiple reports, extract specific pages, or compress a large file for an email attachment—has traditionally required expensive software. <strong>DocAgent</strong> is here to change that.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We provide a comprehensive, 100% free suite of online PDF tools designed to streamline your document workflow. Our platform empowers you to perform complex document manipulations directly in your web browser, eliminating the need for complex software installations, mandatory sign-ups, or costly subscriptions.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why Choose DocAgent for Your PDF Needs?</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Finding a reliable online PDF tool can be challenging. Many platforms restrict your file sizes, limit the number of times you can use a tool per day, or worse, compromise your privacy by storing your sensitive documents. At DocAgent, we have built our platform around three core pillars: <strong>Speed, Security, and Simplicity.</strong>
          </p>
          <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
            <li><strong>Uncompromising Security and Privacy:</strong> We know that your documents often contain sensitive personal, financial, or legal information. When you upload a file to DocAgent, it is processed via an encrypted connection. Furthermore, we maintain a strict auto-deletion policy. Every uploaded file and its processed output is permanently deleted from our servers within one hour. We do not keep backups, and we do not read your data.</li>
            <li><strong>Lightning-Fast Processing:</strong> Time is money. Our backend is powered by state-of-the-art cloud infrastructure. This means that even resource-intensive tasks like compressing high-resolution PDFs or merging dozens of files happen in mere seconds.</li>
            <li><strong>Universal Accessibility:</strong> Because DocAgent is completely web-based, it works flawlessly on any operating system—be it Windows, macOS, Linux, or ChromeOS. You can even manage your PDFs on the go using your iOS or Android mobile browser.</li>
            <li><strong>Completely Free to Use:</strong> We believe essential document tools should be accessible to everyone. Our core functionalities are entirely free, supported by unobtrusive advertisements that allow us to keep the servers running without passing the cost onto you.</li>
          </ul>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Explore Our Most Popular Tools</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            DocAgent offers a wide array of tools to handle any PDF-related task you might encounter:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Merge PDF</h4>
              <p className="text-gray-600 text-sm">Combine multiple PDFs into a single, cohesive document. Perfect for consolidating monthly reports, combining scanned receipts, or organizing research papers.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Split PDF</h4>
              <p className="text-gray-600 text-sm">Extract specific pages from a large document. If you only need chapter 3 of an e-book or a single invoice from a bulk billing file, this tool isolates it instantly.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Compress PDF</h4>
              <p className="text-gray-600 text-sm">Reduce the file size of your PDFs while maintaining maximum visual quality. Essential for bypassing strict email attachment limits.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Convert PDF Formats</h4>
              <p className="text-gray-600 text-sm">Transform your PDFs into editable Word documents, or extract images by converting to JPG. You can also seamlessly turn images or Word files back into PDFs.</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">How It Works: A Seamless User Experience</h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We have invested heavily in our user interface to ensure that performing complex document operations is as simple as dragging and dropping a file. Here is how easy it is to use any tool on DocAgent:
          </p>
          <ol className="list-decimal pl-6 text-gray-600 space-y-4 mb-8">
            <li><strong>Select Your Tool:</strong> Navigate to the tool you need from our homepage grid or the top navigation bar.</li>
            <li><strong>Upload Your Files:</strong> Drag and drop your documents into the upload zone, or click to browse your device's file explorer.</li>
            <li><strong>Configure Options:</strong> (If applicable) rearrange your files, select specific pages, or set passwords.</li>
            <li><strong>Process and Download:</strong> Click the action button. Our cloud servers will process your request in seconds, providing a direct download link for your new file.</li>
          </ol>

          <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 not-prose">
              <h4 className="font-bold text-gray-900 mb-2">Do I need to create an account to use DocAgent?</h4>
              <p className="text-gray-600 text-sm">No. You can use all of our PDF tools immediately without registering for an account or providing an email address.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 not-prose">
              <h4 className="font-bold text-gray-900 mb-2">Are my uploaded documents safe?</h4>
              <p className="text-gray-600 text-sm">Absolutely. We use 256-bit encryption for all file transfers. Furthermore, our automated system permanently deletes your files from our servers 60 minutes after processing.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 not-prose">
              <h4 className="font-bold text-gray-900 mb-2">Can I use DocAgent on my smartphone?</h4>
              <p className="text-gray-600 text-sm">Yes. Our website is fully responsive and optimized for mobile browsers on both Android and iOS devices, allowing you to manage PDFs anywhere.</p>
            </div>
          </div>
          
          <div className="mt-12 p-8 bg-blue-50 rounded-3xl border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-900 mb-4 mt-0">Ready to get started?</h3>
            <p className="text-blue-800 mb-0">Scroll up to select a tool from our grid and experience the fastest, most secure way to manage your PDF files online today.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
