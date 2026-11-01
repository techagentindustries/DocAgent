import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - DocAgent',
  description: 'Read the Privacy Policy of DocAgent. Learn how we protect your files, process your data, and ensure complete confidentiality when using our PDF tools.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-blue max-w-none">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-8">Privacy Policy</h1>
          <p className="text-gray-500 text-sm mb-12">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>

          <p>
            At DocAgent (accessible from https://docagent.co.in), one of our main priorities is the privacy of our visitors and users. This Privacy Policy document contains types of information that is collected and recorded by DocAgent and how we use it.
          </p>

          <h2>1. File Processing and Document Security</h2>
          <p>
            We understand that the documents you upload to DocAgent may contain highly sensitive, personal, or confidential information. <strong>Our primary commitment is to your document's privacy.</strong>
          </p>
          <ul>
            <li><strong>Automated Deletion:</strong> Any files (PDFs, images, or Word documents) that you upload to our servers are kept strictly temporarily. All uploaded files and the resulting processed files are automatically and permanently deleted from our servers within exactly one (1) hour of processing.</li>
            <li><strong>No Backups:</strong> We do not keep backups of your uploaded documents. Once the automated deletion occurs, the files are completely unrecoverable.</li>
            <li><strong>No Human Access:</strong> Our file processing is 100% automated. No human employee, contractor, or third party ever views, accesses, or analyzes the contents of your documents.</li>
          </ul>

          <h2>2. Information We Collect</h2>
          <p>
            While we do not collect or store the contents of your documents, we may collect standard log information to ensure the smooth operation of our service:
          </p>
          <ul>
            <li><strong>Log Files:</strong> Like many standard web servers, we use log files. These include internet protocol (IP) addresses, browser type, internet service provider (ISP), referring/exit pages, and timestamps. This information is not linked to any information that is personally identifiable.</li>
            <li><strong>Cookies and Web Beacons:</strong> We use cookies to store information about visitors' preferences, and to customize our web page content based on visitors' browser type and other information.</li>
          </ul>

          <h2>3. Google AdSense and DoubleClick DART Cookie</h2>
          <p>
            Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>
          </p>
          <p>
            Our advertising partners may use cookies and web beacons on our site. These third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on DocAgent, which are sent directly to users' browser. They automatically receive your IP address when this occurs.
          </p>
          <p>
            <em>Note that DocAgent has no access to or control over these cookies that are used by third-party advertisers.</em>
          </p>

          <h2>4. Third Party Privacy Policies</h2>
          <p>
            DocAgent's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
          </p>

          <h2>5. GDPR Data Protection Rights</h2>
          <p>
            We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the following:
          </p>
          <ul>
            <li><strong>The right to access:</strong> You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
            <li><strong>The right to erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
          </ul>
          <p>Since we do not create user accounts or store personal data beyond temporary IP logs and standard cookies, the scope of data available for these requests is extremely limited.</p>

          <h2>6. Contact Us</h2>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us through email at <strong>privacy@docagent.co.in</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
