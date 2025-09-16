import Link from 'next/link';
import Image from 'next/image';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

// --- FOOTER REDESIGN ---
// A clean, professional footer with a better layout and social links.

const Footer = () => {
  return (
    <footer className="bg-brand-blue-dark text-brand-gray-light">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand and About */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image src="/logo-placeholder.svg" alt="New OM Driving School Logo" width={40} height={40} className="bg-white rounded-full p-1"/>
              <span className="text-xl font-heading font-bold text-white">New OM Driving School</span>
            </Link>
            <p className="text-brand-gray-dark text-sm">
              Your trusted partner in learning to drive safely and confidently.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold font-heading text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-sm text-brand-gray-dark hover:text-brand-accent transition-colors">Services</Link></li>
              <li><Link href="/driving-class" className="text-sm text-brand-gray-dark hover:text-brand-accent transition-colors">Driving Class</Link></li>
              <li><Link href="/inquiry" className="text-sm text-brand-gray-dark hover:text-brand-accent transition-colors">Inquiry</Link></li>
              <li><Link href="/contact" className="text-sm text-brand-gray-dark hover:text-brand-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold font-heading text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <FaMapMarkerAlt className="text-brand-accent mt-1 flex-shrink-0" />
                <span className="text-brand-gray-dark">123 Driving School Lane, City, State 12345</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <FaPhone className="text-brand-accent" />
                <a href="tel:+911234567890" className="text-brand-gray-dark hover:text-brand-accent">+91 12345 67890</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <FaEnvelope className="text-brand-accent" />
                <a href="mailto:info@omdrivingschool.com" className="text-brand-gray-dark hover:text-brand-accent">info@omdrivingschool.com</a>
              </li>
            </ul>
          </div>

          {/* Social & CTA */}
          <div>
            <h3 className="text-lg font-semibold font-heading text-white mb-4">Connect With Us</h3>
            <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors w-full">
              <FaWhatsapp size={20} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        <div className="border-t border-brand-blue/50 mt-10 pt-6 text-center">
          <p className="text-sm text-brand-gray-dark">&copy; {new Date().getFullYear()} New OM Driving School. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
