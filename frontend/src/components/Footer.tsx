import Link from 'next/link';
import { FileText } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <FileText className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">DocAgent</span>
            </Link>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Your Complete PDF Toolkit. Fast, secure, and easy to use tools for all your document needs.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Top Tools</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/tools/merge-pdf" className="text-gray-500 hover:text-blue-600 transition-colors">Merge PDF</Link></li>
              <li><Link href="/tools/split-pdf" className="text-gray-500 hover:text-blue-600 transition-colors">Split PDF</Link></li>
              <li><Link href="/tools/compress-pdf" className="text-gray-500 hover:text-blue-600 transition-colors">Compress PDF</Link></li>
              <li><Link href="/tools/pdf-to-word" className="text-gray-500 hover:text-blue-600 transition-colors">PDF to Word</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-blue-600 transition-colors">Blog & Guides</Link></li>
              <li><Link href="/faq" className="text-gray-500 hover:text-blue-600 transition-colors">FAQ</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-blue-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/privacy-policy" className="text-gray-500 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-500 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="text-gray-500 hover:text-blue-600 transition-colors">Disclaimer</Link></li>
              <li><Link href="/cookie-policy" className="text-gray-500 hover:text-blue-600 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} DocAgent. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
