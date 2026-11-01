'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, FileDown, CheckCircle2 } from 'lucide-react';

export default function CompressPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleCompress = async () => {
    if (files.length === 0) {
      alert('Please select a PDF file to compress.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/compress`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Compression failed');
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error) {
      console.error(error);
      alert('An error occurred while compressing the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-green-600 to-emerald-800 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <FileDown className="w-16 h-16 mx-auto mb-6 text-green-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Compress PDF Files</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Reduce PDF file size without losing quality. Optimized for email and web sharing.
          </p>
        </div>
      </section>

      <section className="-mt-20 px-4 mb-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border border-gray-100">
             <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-bold text-sm tracking-wide mb-6 uppercase">
                Coming Soon
             </div>
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Development in Progress</h2>
             <p className="text-gray-500 text-lg">We are currently upgrading this tool to provide you with the best possible experience. It will be available very soon. Please check back later!</p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-green">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Do You Need to Compress PDFs?</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          While PDFs are excellent for retaining formatting across different devices, they can easily become enormous in file size. A PDF filled with high-resolution images, detailed vectors, or scanned pages can quickly balloon to over 50MB. This presents a massive problem when you need to upload a resume to a job portal, submit an assignment to a university system, or simply email a document to a colleague. Most email providers (like Gmail and Outlook) have strict 25MB attachment limits. DocAgent's free online PDF Compressor solves this instantly by intelligently reducing the file size without compromising readability.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">How Does PDF Compression Work?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          When you upload a file to our server, our compression algorithm analyzes the internal structure of the PDF. It performs a variety of optimizations:
        </p>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Image Downsampling:</strong> High-resolution print-quality images (300 DPI) are often unnecessary for digital viewing. We optimize these images to web-standard resolutions (144 DPI or 72 DPI) which dramatically reduces the file size.</li>
          <li><strong>Font Subsetting:</strong> Sometimes a PDF embeds an entire font family (like Arial Bold, Italic, Regular) even if only a few characters of that font are used. We subset the fonts so only the used characters are stored.</li>
          <li><strong>Removing Invisible Elements:</strong> We strip out unnecessary metadata, hidden layers, and off-screen vector data that bloats the document size.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Will I Lose Quality?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Our compression tool uses "lossy" compression for images and "lossless" compression for text and vectors. This means the text will remain 100% crisp and searchable, while images might lose a tiny fraction of extreme detail that is invisible to the naked eye on a computer screen. The final document will look virtually identical to the original but will be significantly smaller.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is it Safe to Compress Sensitive Documents Here?</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          Security is the core foundation of DocAgent. We utilize military-grade 256-bit TLS encryption during the upload and download process. Furthermore, we have a strict zero-retention policy. The moment your PDF is compressed and downloaded, our automated scripts permanently erase both the original and compressed files from our cloud servers. No one can ever access your documents.
        </p>
      </section>
    </div>
  );
}
