import Link from 'next/link';
import { FaArrowLeft, FaIdCard, FaPhone, FaFileAlt } from 'react-icons/fa';

export default function LicenseRenewalPage() {
  return (
    <div className="min-h-screen bg-brand-gray-light">
      {/* Header */}
      <div className="bg-brand-blue-dark text-white py-16">
        <div className="container mx-auto px-6">
          <Link href="/services" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-6">
            <FaArrowLeft />
            <span>Back to Services</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">License Renewal</h1>
          <p className="text-xl text-brand-gray-light">Quick and hassle-free license renewal services</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Services */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaIdCard className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">Renewal Services</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">2/4 Wheeler License</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹1,000</p>
                <p className="text-brand-gray-dark">Standard renewal for personal vehicles</p>
              </div>
              
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">Transport License</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹1,200</p>
                <p className="text-brand-gray-dark">Commercial vehicle license renewal</p>
              </div>
              
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">Truck/JCB License</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹2,500+</p>
                <p className="text-brand-gray-dark">Heavy vehicle license renewal</p>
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
                  <h3 className="font-semibold text-brand-blue-dark">Original License</h3>
                  <p className="text-brand-gray-dark text-sm">Current driving license to be renewed</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Mobile Number</h3>
                  <p className="text-brand-gray-dark text-sm">Active mobile number for verification</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Aadhaar Card</h3>
                  <p className="text-brand-gray-dark text-sm">Original Aadhaar card for identity proof</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-brand-accent/10 rounded-lg">
              <h3 className="font-semibold text-brand-blue-dark mb-2">Quick Process</h3>
              <p className="text-brand-gray-dark text-sm">Fast and efficient renewal process with minimal documentation</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-blue-dark mb-4">Ready to Renew Your License?</h2>
            <p className="text-brand-gray-dark mb-6">Contact us today for quick and hassle-free license renewal</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-brand-accent text-brand-blue-dark font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                Contact Us
              </Link>
              <Link href="/inquiry" className="bg-brand-blue-dark text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
