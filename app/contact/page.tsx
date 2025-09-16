import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

// --- CONTACT PAGE REDESIGN ---
// A cleaner, card-based layout for contact information and action buttons.

export default function ContactPage() {
  return (
    <div className="py-20 bg-brand-gray-light animate-fade-in-up">
      <div className="container mx-auto px-6">
        <h1 className="section-title">Contact Us</h1>
        <p className="section-subtitle mb-16">We're here to help. Reach out to us through any of the methods below.</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Details Card */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-brand-gray/20">
            <h2 className="text-2xl font-bold font-heading mb-8">Get in Touch</h2>
            <ul className="space-y-6 text-lg">
              <li className="flex items-start gap-4">
                <div className="bg-brand-accent/10 p-3 rounded-full text-brand-accent mt-1"><FaMapMarkerAlt /></div>
                <div>
                  <h3 className="font-bold font-heading text-brand-blue-dark">Office Address</h3>
                  <p className="text-brand-gray-dark">123 Driving School Lane, Near City Center, Pune, Maharashtra 411001</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-brand-accent/10 p-3 rounded-full text-brand-accent mt-1"><FaPhone /></div>
                <div>
                  <h3 className="font-bold font-heading text-brand-blue-dark">Phone</h3>
                  <a href="tel:+911234567890" className="text-brand-gray-dark hover:text-brand-accent">+91 12345 67890</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-brand-accent/10 p-3 rounded-full text-brand-accent mt-1"><FaEnvelope /></div>
                <div>
                  <h3 className="font-bold font-heading text-brand-blue-dark">Email</h3>
                  <a href="mailto:info@omdrivingschool.com" className="text-brand-gray-dark hover:text-brand-accent">info@omdrivingschool.com</a>
                </div>
              </li>
            </ul>
            <div className="mt-10 pt-6 border-t border-brand-gray flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-green-500 text-white font-bold py-3 px-6 rounded-full hover:bg-green-600 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
                <FaWhatsapp /> WhatsApp
              </a>
              <a href="tel:+911234567890" className="flex-1 text-center bg-brand-blue text-white font-bold py-3 px-6 rounded-full hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105">
                <FaPhone /> Call Us
              </a>
            </div>
          </div>

          {/* Google Map */}
          <div className="h-[550px] w-full rounded-xl overflow-hidden shadow-lg border border-brand-gray/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.181422333303!2d73.85674371489252!3d18.52043038740953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c079a6a5a26d%3A0x4f2b95e4a2d78c7c!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620654012345!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
