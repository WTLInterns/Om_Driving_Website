import Link from 'next/link';
import { FaArrowLeft, FaShieldAlt, FaCalendarAlt, FaFileAlt } from 'react-icons/fa';

export default function InsurancePage() {
  return (
    <div className="min-h-screen bg-brand-gray-light">
      {/* Header */}
      <div className="bg-brand-blue-dark text-white py-16">
        <div className="container mx-auto px-6">
          <Link href="/services" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-6">
            <FaArrowLeft />
            <span>Back to Services</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Insurance Services</h1>
          <p className="text-xl text-brand-gray-light">Vehicle insurance information and assistance</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Services */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaShieldAlt className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">Insurance Services</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">Insurance Expiry Check</h3>
                <p className="text-brand-gray-dark mb-4">We help you check your vehicle insurance expiry date and provide timely reminders for renewal.</p>
                <div className="bg-brand-accent/10 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <FaCalendarAlt className="text-brand-accent" />
                    <span className="font-semibold text-brand-blue-dark">What We Provide:</span>
                  </div>
                  <ul className="text-brand-gray-dark text-sm space-y-1">
                    <li>• Insurance expiry date verification</li>
                    <li>• Renewal reminders via SMS/Call</li>
                    <li>• Insurance policy details check</li>
                    <li>• Assistance with renewal process</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Why Check Insurance Expiry?</h3>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• Avoid legal penalties and fines</li>
                  <li>• Ensure continuous coverage</li>
                  <li>• Plan renewal in advance</li>
                  <li>• Avoid last-minute hassles</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Required Documents */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaFileAlt className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">Required Documents</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Registration Certificate (RC)</h3>
                  <p className="text-brand-gray-dark text-sm">Vehicle registration certificate for verification</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">PAN Card</h3>
                  <p className="text-brand-gray-dark text-sm">PAN card for identity verification</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Email ID</h3>
                  <p className="text-brand-gray-dark text-sm">Valid email address for communication</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Mobile Number</h3>
                  <p className="text-brand-gray-dark text-sm">Active mobile number for updates</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">Quick Service</h3>
              <p className="text-blue-700 text-sm">Get instant insurance expiry information and renewal assistance</p>
            </div>
          </div>
        </div>

        {/* Insurance Benefits */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-blue-dark text-center mb-12">Insurance Benefits</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Legal Protection</h3>
              <p className="text-brand-gray-dark">Stay compliant with traffic laws and avoid penalties</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCalendarAlt className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Timely Reminders</h3>
              <p className="text-brand-gray-dark">Never miss renewal dates with our reminder service</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFileAlt className="text-brand-accent text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Easy Process</h3>
              <p className="text-brand-gray-dark">Simple documentation and quick verification</p>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-blue-dark text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">1</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Submit Details</h3>
              <p className="text-brand-gray-dark text-sm">Provide vehicle and contact details</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">2</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Verification</h3>
              <p className="text-brand-gray-dark text-sm">We verify your insurance details</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">3</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Expiry Check</h3>
              <p className="text-brand-gray-dark text-sm">Check and confirm expiry date</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">4</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Notification</h3>
              <p className="text-brand-gray-dark text-sm">Receive expiry information and reminders</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-blue-dark mb-4">Check Your Insurance Expiry</h2>
            <p className="text-brand-gray-dark mb-6">Stay protected and avoid penalties with our insurance verification service</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-brand-accent text-brand-blue-dark font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                Contact Us
              </Link>
              <Link href="/inquiry" className="bg-brand-blue-dark text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                Check Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
