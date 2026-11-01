'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import AdSlot from '@/components/AdSlot';
import { Download, Loader2, Settings, CheckCircle2, RotateCw } from 'lucide-react';

export default function RotatePdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [angle, setAngle] = useState<number>(90);

  const handleRotate = async () => {
    if (files.length === 0) {
      alert('Please select a PDF file to rotate.');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      formData.append('angle', angle.toString());
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/rotate`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Rotation failed');
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error) {
      console.error(error);
      alert('An error occurred while rotating the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Tool Header */}
      <section className="bg-gradient-to-b from-yellow-500 to-yellow-600 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <Settings className="w-16 h-16 mx-auto mb-6 text-yellow-100" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Rotate PDF Files</h1>
          <p className="text-xl text-yellow-50 max-w-2xl mx-auto">
            Fix upside-down PDFs or flip them instantly. Secure, fast, and completely free.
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
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl border border-gray-200 w-full sm:w-auto">
                      <button 
                        onClick={() => setAngle(90)} 
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${angle === 90 ? 'bg-yellow-500 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
                      >
                        Right 90°
                      </button>
                      <button 
                        onClick={() => setAngle(180)} 
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${angle === 180 ? 'bg-yellow-500 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
                      >
                        Upside Down
                      </button>
                      <button 
                        onClick={() => setAngle(270)} 
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${angle === 270 ? 'bg-yellow-500 text-white' : 'text-gray-600 hover:bg-gray-200'}`}
                      >
                        Left 90°
                      </button>
                    </div>

                    <button 
                      onClick={handleRotate}
                      disabled={isProcessing || files.length === 0}
                      className="w-full sm:w-auto flex justify-center items-center gap-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-yellow-500/30"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <RotateCw className="w-5 h-5" />
                          Rotate PDF
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border border-gray-100">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Success!</h2>
              <p className="text-gray-500 mb-8 text-lg">Your PDF has been rotated successfully.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href={downloadUrl} 
                  download={`Rotated_DocAgent_${Date.now()}.pdf`}
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-green-600/30"
                >
                  <Download className="w-6 h-6" />
                  Download PDF
                </a>
                <button 
                  onClick={() => { setDownloadUrl(null); setFiles([]); setAngle(90); }}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
                >
                  Rotate Another
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot adSlot="rotate_tool_top" className="max-w-4xl mx-auto mb-12" />

      {/* SEO Content Section */}
      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-yellow">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Rotate PDF Documents Online</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          It happens all the time: someone sends you a scanned document, but it was scanned upside down or in landscape mode instead of portrait. Reading a PDF sideways is incredibly frustrating. Our free Rotate PDF tool solves this exact problem by letting you permanently change the orientation of your PDF document in a matter of seconds.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Are the Changes Permanent?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Yes! Unlike your PDF viewer application that might temporarily rotate the view for you on your screen, our tool permanently rewrites the orientation data in the PDF file itself. This means that when you download the file and email it to a colleague, it will open perfectly right-side up for them as well.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Safe, Fast, and Secure</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          We process all rotations directly on our lightning-fast servers. More importantly, we respect your privacy. Every document you upload for rotation is secured with 256-bit encryption and is permanently deleted from our servers one hour after processing. There is no risk of your data leaking or being viewed by third parties.
        </p>
      </section>
    </div>
  );
}
