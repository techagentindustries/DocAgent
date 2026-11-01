'use client';

import { useState } from 'react';
import DragDropUpload from '@/components/DragDropUpload';
import { Download, Loader2, Lock, CheckCircle2 } from 'lucide-react';
import AdSlot from '@/components/AdSlot';

export default function ProtectPdfPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleProtect = async () => {
    if (files.length === 0) {
      alert('Please select a PDF file to protect.');
      return;
    }
    if (!password || password.length < 4) {
      alert('Please enter a password of at least 4 characters.');
      return;
    }
    
    setIsProcessing(true);
    setErrorMsg(null);
    
    try {
      const formData = new FormData();
      formData.append('file', files[0]);
      formData.append('password', password);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/pdf/protect`, {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Protection failed');
      }
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || 'An error occurred while protecting the PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <section className="bg-gradient-to-b from-red-600 to-rose-800 pt-16 pb-32 px-4 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <Lock className="w-16 h-16 mx-auto mb-6 text-red-200" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Protect PDF Files</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto">
            Encrypt your PDF document with a strong password to prevent unauthorized access.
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

      <section className="max-w-4xl mx-auto px-4 prose prose-lg prose-red">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How to Password Protect a PDF File</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          In an age where data breaches and privacy leaks are common, protecting sensitive information is no longer optional—it is a necessity. If you are sending bank statements, medical records, or confidential legal agreements via email, you must ensure that only the intended recipient can open and read the file. Our Protect PDF tool allows you to easily add robust encryption and a strong password to your PDF document in just a few clicks.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">What Kind of Encryption Do We Use?</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          When you use our tool to lock your PDF, we don't just add a superficial lock. We apply industry-standard 128-bit or 256-bit AES (Advanced Encryption Standard) encryption to the file. This mathematically scrambles the contents of the document so that it is completely illegible to anyone who does not possess the correct password. Even if a hacker intercepts your email, the document remains entirely secure.
        </p>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Tips for Choosing a Strong Password</h3>
        <ul className="list-disc pl-6 text-gray-600 space-y-4 mb-8">
          <li><strong>Length over Complexity:</strong> A password like "PurpleElephantDancing123!" is much harder for computers to crack than a short, complex one like "Xq9$p". Aim for at least 12 characters.</li>
          <li><strong>Do not use personal info:</strong> Avoid using your name, birthdate, or company name as the password.</li>
          <li><strong>Secure Sharing:</strong> Never send the password in the same email as the protected PDF. Send the document via email, and text the password to the recipient via a secure messaging app like WhatsApp or Signal.</li>
        </ul>

        <h3 className="text-2xl font-bold text-gray-900 mt-12 mb-4">Privacy and File Deletion</h3>
        <p className="text-gray-600 mb-12 leading-relaxed">
          Because this tool is used for highly sensitive documents, we want to reiterate our strict privacy policy. Your file is uploaded via a secure connection. The encryption happens in isolated server memory. We do not store your password, and we do not store your file. Exactly 60 minutes after you upload your document, both the original and encrypted versions are permanently destroyed from our servers. You maintain 100% control over your data.
        </p>
      </section>
    </div>
  );
}
