'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

export default function JpgToPdfPage() {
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
      files.forEach(file => formData.append('files', file));
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/jpg-to-pdf`, {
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
      setErrorMsg(error.message || 'An error occurred while converting the image.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-indigo-500 to-violet-700 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <ImageIcon className="w-16 h-16 mx-auto mb-6 text-indigo-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Convert JPG to PDF</h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Turn your images (JPG, PNG) into a single, high-quality PDF document.
          </p>
        </div>
      </section>

      <section className="-mt-20 px-4 mb-24">
        <div className="max-w-4xl mx-auto">
          {!downloadUrl ? (
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative">
              <DragDropUpload 
                multiple={true} 
                accept=".jpg,.jpeg,.png,image/jpeg,image/png" 
                maxFiles={20} 
                onFilesSelected={setFiles} 
              />
              
              {files.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col items-center">
                  <button 
                    onClick={handleConvert}
                    disabled={isProcessing}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-indigo-600/30"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Converting...
                      </>
                    ) : (
                      <>
                        Convert {files.length} {files.length === 1 ? 'Image' : 'Images'} to PDF
                      </>
                    )}
                  </button>
                  {errorMsg && (
                    <div className="mt-4 p-4 w-full bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                      {errorMsg}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border border-gray-100">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Conversion Successful!</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <a 
                  href={downloadUrl} 
                  download={`DocAgent_Document_${Date.now()}.pdf`}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-green-600/30"
                >
                  <Download className="w-6 h-6" />
                  Download PDF
                </a>
                <button 
                  onClick={() => { setDownloadUrl(null); setFiles([]); }}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
                >
                  Convert Another
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-indigo">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Create PDFs from Photos and Images</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          If you've taken photos of documents using your smartphone, you likely have a bunch of scattered JPG or PNG images in your gallery. Sending these individual images via email is unprofessional and messy. DocAgent's JPG to PDF tool allows you to easily combine your photos into a single, neat PDF document that is perfect for sending to businesses, schools, or government portals.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Are My Images Compressed?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          We embed your original images directly into the PDF structure without applying aggressive downscaling. This ensures that the text in your photographed documents remains sharp and legible. If the resulting PDF is too large for your email limit, you can easily run it through our free Compress PDF tool afterwards!
        </p>
      </section>
    </div>
  );
}
