'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, FileText, CheckCircle2 } from 'lucide-react';

export default function PdfToWordPage() {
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
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/to-word`, {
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
      setErrorMsg(error.message || 'An error occurred while converting the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-blue-700 to-blue-900 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <FileText className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Convert PDF to Word</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Easily convert your PDF files into editable Microsoft Word documents (DOCX).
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

      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-blue">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Convert PDF to Word Free</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          PDFs are great for keeping your formatting intact when sharing, but they are notoriously difficult to edit. If you need to make changes to a contract, update a resume, or edit a report, you need it in an editable format like Microsoft Word (DOCX). With DocAgent's free online PDF to Word converter, you can transform your static documents into fully editable Word files in seconds, without downloading any software.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Will the Formatting Be Preserved?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Yes! Our advanced conversion engine doesn't just extract plain text. It intelligently analyzes the structure of your PDF—including tables, columns, font styles, and images—and rebuilds them precisely as native Microsoft Word elements. This means you won't have to spend hours reformatting your document after conversion.
        </p>
      </section>
    </div>
  );
}
