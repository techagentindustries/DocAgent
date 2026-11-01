import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer - DocAgent',
  description: 'Disclaimer for the use of DocAgent. Read our limitations of liability and service provisions.',
};

export default function DisclaimerPage() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-blue max-w-none">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-8">Disclaimer</h1>
          
          <p>
            The information contained on https://docagent.co.in website (the "Service") is for general information and utility purposes only.
          </p>
          
          <p>
            DocAgent assumes no responsibility for errors or omissions in the contents on the Service. Our PDF processing tools are provided automatically by software algorithms. While we strive for 100% accuracy in document conversion, merging, and compression, variations in document formatting may occasionally result in unexpected outputs.
          </p>

          <h2>1. External Links Disclaimer</h2>
          <p>
            The DocAgent website may contain links to external websites that are not provided or maintained by or in any way affiliated with DocAgent. Please note that the DocAgent does not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
          </p>

          <h2>2. No Professional Advice</h2>
          <p>
            The tools provided on this website are not intended to constitute legal, financial, or professional advice. If you are processing sensitive legal contracts or financial documents, it is your responsibility to verify the integrity and accuracy of the processed output before relying upon it.
          </p>

          <h2>3. "As Is" Service</h2>
          <p>
            The Service is provided "as is", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose and noninfringement. In no event shall the authors or copyright holders be liable for any claim, damages or other liability, whether in an action of contract, tort or otherwise, arising from, out of or in connection with the Service or the use or other dealings in the Service.
          </p>
        </div>
      </div>
    </div>
  );
}
