import Link from 'next/link';
import { FaArrowLeft, FaCar, FaExchangeAlt, FaFileAlt } from 'react-icons/fa';

export default function VehicleServicesPage() {
  return (
    <div className="min-h-screen bg-brand-gray-light">
      {/* Header */}
      <div className="bg-brand-blue-dark text-white py-16">
        <div className="container mx-auto px-6">
          <Link href="/services" className="inline-flex items-center gap-2 text-brand-accent hover:text-white transition-colors mb-6">
            <FaArrowLeft />
            <span>Back to Services</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Vehicle Services</h1>
          <p className="text-xl text-brand-gray-light">Complete vehicle documentation and transfer services</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Services */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaCar className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">Our Services</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">HP Cancel</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹1,500</p>
                <p className="text-brand-gray-dark">Hypothecation cancellation service</p>
              </div>
              
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">Vehicle Transfer</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹1,500</p>
                <p className="text-brand-gray-dark">Ownership transfer for personal vehicles</p>
              </div>
              
              <div className="border-l-4 border-brand-accent pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">Transport Vehicle Transfer</h3>
                <p className="text-3xl font-bold text-brand-accent mb-2">₹10,000</p>
                <p className="text-brand-gray-dark">Commercial vehicle ownership transfer</p>
              </div>
            </div>
          </div>

          {/* Number Plate Transfer */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <FaExchangeAlt className="text-brand-accent text-2xl" />
              <h2 className="text-2xl font-bold text-brand-blue-dark">Number Plate Transfer</h2>
            </div>
            
            <div className="space-y-6">
              <div className="border-l-4 border-green-500 pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">4 Wheeler</h3>
                <p className="text-3xl font-bold text-green-600 mb-2">₹15,000</p>
                <p className="text-brand-gray-dark">Car/SUV number plate transfer</p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-6">
                <h3 className="text-lg font-semibold text-brand-blue-dark mb-2">2 Wheeler</h3>
                <p className="text-3xl font-bold text-blue-600 mb-2">₹10,000</p>
                <p className="text-brand-gray-dark">Bike/Scooter number plate transfer</p>
              </div>
              
              <div className="bg-brand-accent/10 p-4 rounded-lg">
                <h3 className="font-semibold text-brand-blue-dark mb-2">What's Included</h3>
                <ul className="text-brand-gray-dark text-sm space-y-1">
                  <li>• Complete documentation</li>
                  <li>• RTO processing</li>
                  <li>• New number plate</li>
                  <li>• Updated RC book</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Service Features */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-blue-dark text-center mb-12">Why Choose Our Services?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFileAlt className="text-brand-accent text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Complete Documentation</h3>
              <p className="text-brand-gray-dark">We handle all paperwork and documentation for you</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCar className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Fast Processing</h3>
              <p className="text-brand-gray-dark">Quick turnaround time with efficient service</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaExchangeAlt className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-brand-blue-dark mb-3">Hassle-Free</h3>
              <p className="text-brand-gray-dark">No need to visit RTO office multiple times</p>
            </div>
          </div>
        </div>

        {/* Process Steps */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-brand-blue-dark text-center mb-12">Simple Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">1</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Document Submission</h3>
              <p className="text-brand-gray-dark text-sm">Submit required documents</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">2</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Verification</h3>
              <p className="text-brand-gray-dark text-sm">Document verification process</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">3</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">RTO Processing</h3>
              <p className="text-brand-gray-dark text-sm">Official RTO processing</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-accent rounded-full flex items-center justify-center text-brand-blue-dark font-bold text-xl mx-auto mb-4">4</div>
              <h3 className="font-semibold text-brand-blue-dark mb-2">Completion</h3>
              <p className="text-brand-gray-dark text-sm">Service completion and delivery</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-brand-blue-dark mb-4">Need Vehicle Services?</h2>
            <p className="text-brand-gray-dark mb-6">Get professional vehicle documentation and transfer services</p>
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
