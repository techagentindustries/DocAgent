'use client';

import { useEffect, useRef, useState } from 'react';
import { X, FileText } from 'lucide-react';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

export default function FilePreview({ file, onRemove }: FilePreviewProps) {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let objectUrl: string;
    let renderTask: any = null;
    let loadingTask: any = null;

    const generatePdfThumbnail = async () => {
      try {
        // Dynamically import pdfjs-dist only on the client-side
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/lib/pdfjs/pdf.worker.min.mjs';

        objectUrl = URL.createObjectURL(file);
        loadingTask = pdfjsLib.getDocument({ url: objectUrl });
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);
        
        const scale = 1.0;
        const viewport = page.getViewport({ scale });
        
        // Use an in-memory canvas instead of a ref to avoid React Strict Mode render conflicts
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) return;
        
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        const renderContext = {
          canvasContext: context,
          viewport: viewport,
          canvas: canvas
        };
        
        renderTask = page.render(renderContext);
        await renderTask.promise;
        
        setThumbnailUrl(canvas.toDataURL());
        setIsLoading(false);
      } catch (error: any) {
        // Ignore cancellation errors that occur when component unmounts during drag-and-drop
        if (error?.name !== 'RenderingCancelledException' && !error?.message?.includes('Unexpected server response')) {
          console.error('Error generating PDF thumbnail:', error);
        }
        setIsLoading(false);
      }
    };

    if (file.type.startsWith('image/')) {
      objectUrl = URL.createObjectURL(file);
      setThumbnailUrl(objectUrl);
      setIsLoading(false);
    } else if (file.type === 'application/pdf') {
      generatePdfThumbnail();
    } else {
      setIsLoading(false);
    }

    return () => {
      if (renderTask) {
        try { renderTask.cancel(); } catch (e) {}
      }
      if (loadingTask) {
        try { loadingTask.destroy(); } catch (e) {}
      }
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [file]);

  return (
    <div className="relative group bg-white rounded-lg shadow-sm border border-gray-200 p-2 flex flex-col items-center hover:shadow-md transition-shadow">
      <button 
        onClick={onRemove}
        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-sm"
        title="Remove file"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="w-full h-32 flex items-center justify-center bg-gray-50 rounded mb-2 overflow-hidden relative">
        {isLoading ? (
          <div className="animate-pulse bg-gray-200 w-full h-full rounded" />
        ) : thumbnailUrl ? (
          <img 
            src={thumbnailUrl} 
            alt={file.name} 
            className="max-h-full object-contain shadow-sm border border-gray-100"
          />
        ) : (
          <FileText className="w-12 h-12 text-gray-300" />
        )}
      </div>
      
      <p className="text-xs font-medium text-gray-700 w-full text-center truncate px-1" title={file.name}>
        {file.name}
      </p>
    </div>
  );
}
