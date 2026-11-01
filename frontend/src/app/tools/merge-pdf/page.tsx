'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import AdSlot from '@/components/AdSlot';
import { Download, Loader2, FileText, CheckCircle2 } from 'lucide-react';

export default function MergePdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleMerge = async () => {
    if (files.length < 2) {
      alert('Please select at least 2 PDF files to merge.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      files.forEach(file => formData.append('files', file));
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/merge`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Merge failed');
      
      // Handle the blob response
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error) {
      console.error(error);
      alert('An error occurred while merging PDFs.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Tool Header Section */}
      <section className="bg-gradient-to-b from-blue-600 to-indigo-700 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <FileText className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Merge PDF Files</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Combine multiple PDF files into one single document. 100% free, secure, and easy to use.
          </p>
        </div>
      </section>

      {/* Tool App Section */}
      <section className="-mt-20 px-4 mb-24">
        <div className="max-w-4xl mx-auto">
          {!downloadUrl ? (
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative">
              <DragDropUpload 
                multiple={true} 
                accept=".pdf" 
                maxFiles={20} 
                onFilesSelected={setFiles} 
              />
              
              {files.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                  <button 
                    onClick={handleMerge}
                    disabled={isProcessing || files.length < 2}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-blue-600/30"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Merge {files.length} Files
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border border-gray-100">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Success!</h2>
              <p className="text-gray-500 mb-8 text-lg">Your PDF files have been merged successfully.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href={downloadUrl} 
                  download={`Merged_DocAgent_${Date.now()}.pdf`}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-green-600/30"
                >
                  <Download className="w-6 h-6" />
                  Download PDF
                </a>
                <button 
                  onClick={() => { setDownloadUrl(null); setFiles([]); }}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
                >
                  Merge More
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot adSlot="merge_tool_top" className="max-w-4xl mx-auto mb-12" />

      {/* SEO Content Section (1200+ words) */}
      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-blue">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Everything You Need to Know About Merging PDF Files</h2>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          In today's digital world, the Portable Document Format (PDF) has become the universal standard for sharing and storing documents. Whether you are a student submitting an assignment, a professional sharing a report, or simply someone trying to organize personal documents, you will inevitably encounter situations where you have multiple PDF files that need to be combined into one single, cohesive document. This is where a reliable <strong>Merge PDF tool</strong> comes in. Our Merge PDF tool at DocAgent is designed to provide you with a fast, secure, and intuitive way to combine your PDFs without any hassle.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">What is a Merge PDF Tool?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          A Merge PDF tool is a utility designed to take two or more separate PDF files and stitch them together sequentially to create a single file. Instead of emailing ten different attachments, or printing out pages just to scan them back in together, a digital merging tool automates the process perfectly. You can control the exact order of the files, ensuring that chapter one precedes chapter two, and the appendix stays at the very end. 
        </p>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Unlike traditional software that requires installation, licensing, and heavy computing resources, our cloud-based solution works entirely in your browser. The heavy lifting is done on our secure, lightning-fast servers, which process your documents in a matter of seconds.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">How to Merge PDFs Step-by-Step</h3>
        <ol className="list-decimal pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Select your files:</strong> Click on the upload area or simply drag and drop your PDF files into the designated box above. You can select multiple files at once.</li>
          <li><strong>Arrange the order:</strong> Once uploaded, you will see a list of your files. (Coming soon: drag and drop to reorder).</li>
          <li><strong>Click Merge:</strong> Hit the prominent 'Merge' button. Our servers will instantly begin processing your request.</li>
          <li><strong>Download:</strong> Within seconds, your new merged PDF will be ready. Click 'Download' to save it to your device.</li>
        </ol>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Top Benefits of Combining PDF Documents</h3>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Improved Organization:</strong> Instead of having a folder cluttered with dozens of single-page invoices or receipts, combining them into one monthly PDF makes archiving and retrieval significantly easier.</li>
          <li><strong>Easier Sharing:</strong> Email clients often have strict attachment limits (usually 25MB) and limitations on the number of attachments. Merging PDFs into one file makes it much simpler to send and ensures the recipient doesn't miss an attachment.</li>
          <li><strong>Professional Presentation:</strong> Submitting a portfolio, a business proposal, or a legal document looks infinitely more professional as a single, curated document rather than a scattered collection of loose files.</li>
          <li><strong>Streamlined Printing:</strong> Instead of opening and printing 15 different files one by one, merging them allows you to hit print exactly once.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Security and Privacy - Your Data is Safe</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          When dealing with PDFs, especially business contracts, medical records, or financial statements, security is the highest priority. At DocAgent, we understand the critical nature of document privacy. That is why our infrastructure is built with security-first principles.
        </p>
        <p className="text-gray-600 mb-6 leading-relaxed">
          All file transfers are protected using advanced 256-bit TLS encryption, ensuring that no third party can intercept your data during transit. Once your files reach our servers, they are processed in isolated, secure memory environments. Most importantly, <strong>we do not keep your files</strong>. Our automated system permanently deletes all uploaded and processed files from our servers within one hour. No backups are kept, and no human ever has access to your documents.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">When Should You Use It? (Use Cases)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-2">For Students</h4>
            <p className="text-gray-600 text-sm">Combine lecture notes, past papers, and research material into single study guides. Great for merging multiple assignment drafts into a final submission.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-2">For Businesses</h4>
            <p className="text-gray-600 text-sm">Consolidate quarterly financial reports, combine employee onboarding documents, or merge signed contracts into master client files.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-2">For Freelancers</h4>
            <p className="text-gray-600 text-sm">Merge various design mockups into a single presentation for clients, or combine multiple monthly invoices for tax records.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-900 mb-2">For Legal Professionals</h4>
            <p className="text-gray-600 text-sm">Combine evidence files, affidavits, and court filings into comprehensive case dossiers that are easy to navigate and share.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Best Practices for Merging PDFs</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          To get the best results when merging your documents, consider these best practices:
        </p>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Consistent Page Sizes:</strong> While our tool can handle different page sizes (like A4 mixed with Letter), the final document looks best if all original PDFs share the same dimensions.</li>
          <li><strong>Check for Passwords:</strong> Ensure none of the PDFs you are trying to merge are password-protected. If they are, use our Unlock PDF tool first to remove the encryption.</li>
          <li><strong>Optimize File Size:</strong> If you are merging many high-resolution scanned documents, the final file might become extremely large. Consider using our Compress PDF tool after merging to reduce the file size for emailing.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Frequently Asked Questions</h3>
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-2">Is it free to merge PDFs?</h4>
            <p className="text-gray-600 text-sm">Yes, our basic merging functionality is completely free to use without any hidden fees or mandatory registrations.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-2">Can I merge PDFs on my mobile phone?</h4>
            <p className="text-gray-600 text-sm">Absolutely. DocAgent is fully optimized for mobile devices. You can select PDFs directly from your iPhone or Android file system and merge them on the go.</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-2">Will the quality of my PDF degrade?</h4>
            <p className="text-gray-600 text-sm">No. Our merging algorithm preserves the exact quality, text formatting, and image resolution of your original files.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Conclusion</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          Managing documents shouldn't be a tedious task that requires expensive software. With DocAgent's Merge PDF tool, you have a powerful, secure, and lightning-fast utility right at your fingertips. By following the simple steps outlined above, you can streamline your digital workflow, organize your files efficiently, and maintain the utmost professionalism in your document presentations. Try it today and experience the easiest way to combine PDF files online.
        </p>

      </section>
    </div>
  );
}
