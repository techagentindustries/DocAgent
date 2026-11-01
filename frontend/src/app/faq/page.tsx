'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Is DocAgent completely free to use?",
    answer: "Yes! All of our core PDF tools are 100% free to use. We do not require you to create an account or provide credit card information to process your documents. Our service is supported by unobtrusive advertisements."
  },
  {
    question: "Are my files secure?",
    answer: "Absolutely. Security and privacy are our highest priorities. All file transfers are secured with 256-bit TLS encryption. Most importantly, we do not store your files. Every file you upload and process is automatically and permanently deleted from our servers within exactly one hour."
  },
  {
    question: "What is the maximum file size I can upload?",
    answer: "Currently, you can upload files up to 50MB per document. This limit covers 99% of standard PDF use cases including large eBooks, complex presentations, and scanned documents."
  },
  {
    question: "Can I use DocAgent on my mobile phone?",
    answer: "Yes, our website is completely responsive and mobile-friendly. You can merge, split, and convert PDFs directly from your iOS or Android device's web browser without needing to download any app."
  },
  {
    question: "Do you keep a copy of my converted files?",
    answer: "No, we never keep copies of your files. We do not extract text, metadata, or images from your documents for analysis. Our automated servers wipe all data continuously."
  },
  {
    question: "Why did my PDF fail to process?",
    answer: "A failure can occur if the PDF is heavily corrupted, password-protected (and you are trying to merge it without unlocking it first), or if it exceeds the 50MB file size limit. If you have a protected PDF, use our 'Unlock PDF' tool first."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <HelpCircle className="w-16 h-16 mx-auto mb-6 text-blue-600" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to the most common questions about our PDF tools, file security, and usage limits.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl border transition-all duration-200 ${
                openIndex === index ? 'border-blue-500 shadow-md' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-8 py-6 flex justify-between items-center focus:outline-none"
              >
                <h3 className={`text-lg font-semibold pr-8 ${openIndex === index ? 'text-blue-600' : 'text-gray-900'}`}>
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-blue-600 shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400 shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-blue-600 rounded-3xl p-10 text-white shadow-xl">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            If you couldn't find the answer to your question in our FAQ, our support team is ready to help you out.
          </p>
          <a href="/contact" className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
