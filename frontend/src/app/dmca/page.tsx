import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DMCA Policy - DocAgent',
  description: 'Digital Millennium Copyright Act (DMCA) policy and takedown request procedure for DocAgent.',
};

export default function DMCAPage() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-blue max-w-none">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-8">DMCA Policy</h1>
          
          <p>
            DocAgent respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at <a href="http://www.copyright.gov/legislation/dmca.pdf" target="_blank" rel="noopener noreferrer">http://www.copyright.gov/legislation/dmca.pdf</a>, DocAgent will respond expeditiously to claims of copyright infringement.
          </p>

          <h2>1. Our Operational Nature</h2>
          <p>
            Please note that DocAgent is a <strong>utility tool provider</strong>. We do not host a public gallery of user documents, nor do we provide a platform for users to publicly share files. All documents uploaded to our servers are kept strictly private, processed securely in memory, and automatically deleted within one hour. Because we do not publicly host or distribute files, it is extremely rare for copyright infringement to occur on our public-facing infrastructure.
          </p>

          <h2>2. Filing a DMCA Notice</h2>
          <p>
            If you are a copyright owner, authorized to act on behalf of one, or authorized to act under any exclusive right under copyright, please report alleged copyright infringements taking place on or through the Site by completing the following DMCA Notice of Alleged Infringement and delivering it to DocAgent's Designated Copyright Agent.
          </p>
          <p>
            Upon receipt of Notice as described below, DocAgent will take whatever action, in its sole discretion, it deems appropriate, including removal of the challenged content from the Site.
          </p>
          
          <h3>DMCA Notice of Alleged Infringement</h3>
          <ul>
            <li>Identify the copyrighted work that you claim has been infringed.</li>
            <li>Identify the material or link you claim is infringing (or the subject of infringing activity) and that access to which is to be disabled, including at a minimum, if applicable, the URL of the link shown on the Site where such material may be found.</li>
            <li>Provide your mailing address, telephone number, and, if available, email address.</li>
            <li>Include both of the following statements in the body of the Notice:
              <br/><em>"I hereby state that I have a good faith belief that the disputed use of the copyrighted material is not authorized by the copyright owner, its agent, or the law (e.g., as a fair use)."</em>
              <br/><em>"I hereby state that the information in this Notice is accurate and, under penalty of perjury, that I am the owner, or authorized to act on behalf of the owner, of the copyright or of an exclusive right under the copyright that is allegedly infringed."</em>
            </li>
            <li>Provide your full legal name and your electronic or physical signature.</li>
          </ul>

          <h2>3. Designated Copyright Agent</h2>
          <p>
            Deliver this Notice, with all items completed, to DocAgent's Designated Copyright Agent at:
          </p>
          <p>
            <strong>Email:</strong> legal@docagent.co.in
          </p>
        </div>
      </div>
    </div>
  );
}
