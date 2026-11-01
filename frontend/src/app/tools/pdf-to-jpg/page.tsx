'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

export default function PdfToJpgPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleConvert = async () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    setErrorMsg(null);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/to-jpg`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Conversion failed');
      }
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || 'An error occurred while converting the file.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-orange-500 to-amber-700 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <ImageIcon className="w-16 h-16 mx-auto mb-6 text-orange-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Convert PDF to JPG</h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Extract high-quality JPG images from your PDF document instantly.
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

      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-orange">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Convert PDF Pages into Image Files</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Sometimes you need to insert a page of a PDF into a PowerPoint presentation, share it on social media, or embed it in a website. Since most platforms don't support direct PDF embedding, converting your PDF pages into standard JPG images is the easiest solution.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">High Resolution Output</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          DocAgent's PDF to JPG converter does not compromise on quality. We render your PDF pages at an optimal resolution to ensure the resulting JPG images are crystal clear, making them perfect for both digital viewing and high-quality printing.
        </p>
      </section>
    </div>
  );
}
