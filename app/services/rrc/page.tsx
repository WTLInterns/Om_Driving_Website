import Link from 'next/link';
import { FaArrowLeft, FaCertificate, FaClock, FaFileAlt } from 'react-icons/fa';

export default function RRCPage() {
  return (
    <div className="min-h-screen bg-brand-gray-light">
      {/* Header */}
      <div className="bg-brand-blue-dark text-white py-16">
        <div className="container mx-auto px-6">
          <Link href="/services" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-6">
            <FaArrowLeft />
            <span>Back to Services</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">RRC (15 Years)</h1>
          <p className="text-xl text-brand-gray-light">Registration Certificate Renewal Services</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Services */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaCertificate className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">RRC Services</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">4 Wheeler RRC</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹12,000</p>
                <p className="text-brand-gray-dark">Car/SUV registration certificate renewal</p>
              </div>
              
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">2 Wheeler RRC</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹6,000</p>
                <p className="text-brand-gray-dark">Bike/Scooter registration certificate renewal</p>
              </div>
              
              <div className="bg-brand-accent/10 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <FaClock className="text-brand-accent" />
                  <h3 className="font-semibold text-brand-blue-dark">Turnaround Time</h3>
                </div>
                <p className="text-2xl font-bold text-brand-blue-dark">8 Days</p>
                <p className="text-brand-gray-dark text-sm">Complete processing within 8 working days</p>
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
                  <p className="text-brand-gray-dark text-sm">Original RC book of the vehicle</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">PAN Card</h3>
                  <p className="text-brand-gray-dark text-sm">Original PAN card for verification</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Aadhaar Card</h3>
                  <p className="text-brand-gray-dark text-sm">Original Aadhaar card for identity proof</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-brand-blue-dark">Vehicle Photo</h3>
                  <p className="text-brand-gray-dark text-sm">Recent photograph of the vehicle</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-green-50 border-l-4 border-green-400 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">Important Note</h3>
              <p className="text-green-700 text-sm">RRC renewal is mandatory after 15 years of vehicle registration. Avoid penalties by renewing on time.</p>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-blue-dark text-center mb-12">Simple Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">1</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Submit Documents</h3>
              <p className="text-brand-gray-dark text-sm">Provide all required documents</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">2</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Verification</h3>
              <p className="text-brand-gray-dark text-sm">Document verification and processing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">3</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">RTO Processing</h3>
              <p className="text-brand-gray-dark text-sm">RTO office processing and approval</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">4</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Delivery</h3>
              <p className="text-brand-gray-dark text-sm">Receive renewed RC certificate</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-blue-dark mb-4">Need RRC Renewal?</h2>
            <p className="text-brand-gray-dark mb-6">Get your vehicle registration certificate renewed quickly and efficiently</p>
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
