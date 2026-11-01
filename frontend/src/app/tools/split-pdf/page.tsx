'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import AdSlot from '@/components/AdSlot';
import { Download, Loader2, Scissors, CheckCircle2 } from 'lucide-react';

export default function SplitPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleSplit = async () => {
    if (files.length === 0) {
      alert('Please select a PDF file to split.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/split`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Split failed');
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error) {
      console.error(error);
      alert('An error occurred while splitting the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Tool Header */}
      <section className="bg-gradient-to-b from-purple-600 to-indigo-800 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <Scissors className="w-16 h-16 mx-auto mb-6 text-purple-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Split PDF Files</h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            Extract pages from your PDF instantly. Free, secure, and lightning fast.
          </p>
        </div>
      </section>

      {/* Tool App Section */}
      <section className="-mt-20 px-4 mb-24">
        <div className="max-w-4xl mx-auto">
          {!downloadUrl ? (
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative">
              <DragDropUpload 
                multiple={false} 
                accept=".pdf" 
                maxFiles={1} 
                onFilesSelected={setFiles} 
              />
              
              {files.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                  <button 
                    onClick={handleSplit}
                    disabled={isProcessing || files.length === 0}
                    className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-purple-600/30"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Split PDF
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
              <p className="text-gray-500 mb-8 text-lg">Your PDF has been split successfully.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href={downloadUrl} 
                  download={`Split_DocAgent_${Date.now()}.pdf`}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-green-600/30"
                >
                  <Download className="w-6 h-6" />
                  Download PDF
                </a>
                <button 
                  onClick={() => { setDownloadUrl(null); setFiles([]); }}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
                >
                  Split Another
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot adSlot="split_tool_top" className="max-w-4xl mx-auto mb-12" />

      {/* SEO Content Section */}
      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-purple">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Split PDF Pages Online</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Sometimes you only need one or two pages from a massive 100-page PDF document. Sending the entire document via email can exceed file size limits, and reading through unnecessary pages wastes time. With DocAgent's free Split PDF tool, you can instantly extract the exact pages you need without downloading any complex software.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Why Use DocAgent to Split Your PDFs?</h3>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Zero Installation:</strong> Everything happens directly in your browser. No need to install heavy desktop applications like Adobe Acrobat.</li>
          <li><strong>100% Free:</strong> Extracting pages from your document shouldn't cost money. Our tool is completely free for everyone.</li>
          <li><strong>Privacy Guaranteed:</strong> We take your security seriously. All files uploaded to our servers are encrypted and automatically deleted within one hour of processing. No one will ever see your documents.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Common Use Cases for Splitting PDFs</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Splitting PDFs is incredibly useful for professionals, students, and businesses alike:
        </p>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Lawyers & Legal Assistants:</strong> Extract specific evidence pages or single contracts from massive case files.</li>
          <li><strong>Students & Teachers:</strong> Pull out a single chapter from an e-book or separate exam papers for different students.</li>
          <li><strong>Freelancers:</strong> Send only the relevant invoice page from a bulk monthly billing document.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Are My Extracted Pages High Quality?</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          Yes! Our splitting algorithm does not alter or compress the contents of your PDF. The extracted pages will retain their original formatting, image resolution, and text clarity. It is an exact 1:1 copy of the original pages you selected.
        </p>
      </section>
    </div>
  );
}
