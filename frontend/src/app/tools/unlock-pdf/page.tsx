'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, Unlock, Shield, CheckCircle2 } from 'lucide-react';
import AdSlot from '@/components/AdSlot';

export default function UnlockPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleUnlock = async () => {
    if (files.length === 0) {
      alert('Please select a PDF file to unlock.');
      return;
    }
    if (!password) {
      alert('Please enter the password to unlock the file.');
      return;
    }
    
    setIsProcessing(true);
    setErrorMsg(null);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      formData.append('password', password);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/unlock`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Unlock failed');
      }
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || 'An error occurred while unlocking the PDF. Incorrect password?');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-blue-600 to-cyan-800 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <Unlock className="w-16 h-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Unlock PDF Files</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Remove password protection and encryption from your PDF documents instantly.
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
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Remove Password Protection from PDFs</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          It happens often: you receive a bank statement or an invoice that is encrypted with a password. While the encryption is great for sending the file safely over the internet, it becomes incredibly annoying when you need to store it in your personal archives or forward it to your accountant. Typing the password every single time you open the file wastes time. DocAgent's free Unlock PDF tool allows you to permanently strip the password and encryption from your document, giving you a clean, unrestricted PDF file.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Can This Tool Hack a PDF Without the Password?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          No. This is an important distinction. DocAgent is a utility tool, not a hacking software. Our tool removes the "owner restrictions" (which prevent printing, copying, and editing) instantly. However, if the PDF has a "user password" (meaning you cannot even read the file without entering a password), you <strong>must</strong> provide the correct original password to unlock it. Once you provide the correct password, we decrypt the file and save a new copy with the encryption permanently removed.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Is it Legal to Unlock a PDF?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Yes, provided you are the rightful owner of the document or have been given explicit permission to view and modify it. For example, removing the password from your own bank statements so you can store them in your hard drive is perfectly legal and encouraged for personal convenience. You must not use this tool to bypass DRM (Digital Rights Management) on copyrighted books or documents you do not have the rights to.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">100% Safe and Private</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          When dealing with locked documents, security is paramount. Your file and the password you type are transmitted using a secure, encrypted connection. Our automated servers decrypt the file in memory. We do not keep logs of your passwords, and we never save copies of your documents. Everything is purged from our servers within one hour.
        </p>
      </section>
    </div>
  );
}
