import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - DocAgent',
  description: 'Read the Terms and Conditions for using DocAgent. Understand your rights and responsibilities when using our free PDF utility tools.',
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-blue max-w-none">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-8">Terms & Conditions</h1>
          <p className="text-gray-500 text-sm mb-12">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

          <p>
            Welcome to DocAgent! These terms and conditions outline the rules and regulations for the use of DocAgent's Website, located at https://docagent.co.in.
          </p>
          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use DocAgent if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h2>1. Terminology</h2>
          <p>
            The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: "Client", "You" and "Your" refers to you, the person log on this website and compliant to the Company’s terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us", refers to our Company. "Party", "Parties", or "Us", refers to both the Client and ourselves.
          </p>

          <h2>2. Use of Service</h2>
          <p>
            DocAgent provides online tools for processing PDF documents. Our services are provided "as is" and "as available". You agree to use our tools only for lawful purposes. You are strictly prohibited from uploading documents that contain:
          </p>
          <ul>
            <li>Illegal, malicious, or harmful content.</li>
            <li>Content that infringes upon the intellectual property rights of others.</li>
            <li>Malware, viruses, or any code designed to damage or disrupt our systems.</li>
          </ul>

          <h2>3. Intellectual Property</h2>
          <p>
            Unless otherwise stated, DocAgent and/or its licensors own the intellectual property rights for all material on DocAgent (excluding the documents you upload). All intellectual property rights are reserved. You may access this from DocAgent for your own personal use subjected to restrictions set in these terms and conditions.
          </p>

          <h2>4. Document Ownership and Processing</h2>
          <p>
            You retain all rights, ownership, and copyright to the documents you upload to DocAgent. By uploading a document, you grant us a temporary license solely for the purpose of performing the requested processing (e.g., merging, splitting, compressing). As stated in our Privacy Policy, all documents are automatically deleted from our servers within one hour of processing.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            In no event shall DocAgent, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this Website. DocAgent shall not be held liable for any indirect, consequential, or special liability arising out of or in any way related to your use of this Website or the loss/corruption of documents during processing.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            DocAgent reserves the right to revise these Terms at any time as it sees fit, and by using this Website you are expected to review these Terms on a regular basis.
          </p>
        </div>
      </div>
    </div>
  );
}
