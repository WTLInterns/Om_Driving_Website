import Hero from "@/components/Hero";
import LearnerReviews from "@/components/LearnerReviews";
import Link from "next/link";
import { FaCar, FaMotorcycle, FaFileContract, FaShieldAlt, FaTools, FaArrowRight } from "react-icons/fa";

// --- HOME PAGE REDESIGN ---
// Using redesigned components and adding more visual hierarchy with section backgrounds and styled cards.

const quickLinks = [
  { name: "Driving Classes", href: "/services", icon: <FaCar size={28} /> },
  { name: "License Renewal", href: "/services/license-renewal", icon: <FaFileContract size={28} /> },
  { name: "RRC Services", href: "/services/rrc", icon: <FaCar size={28} /> },
  { name: "Insurance", href: "/services/insurance", icon: <FaShieldAlt size={28} /> },
  { name: "Vehicle Services", href: "/services/vehicle-services", icon: <FaTools size={28} /> },
  { name: "2-Wheeler Training", href: "/services", icon: <FaMotorcycle size={28} /> },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in-up">
      <Hero />
      
      {/* Introduction Section */}
      <section className="py-20 bg-brand-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="section-title">Welcome to New OM Driving School</h2>
          <p className="section-subtitle">
            We are committed to providing top-quality driving education and vehicle-related services. Our experienced instructors and comprehensive programs ensure you become a safe, confident, and responsible driver for life.
          </p>
        </div>
      </section>

      {/* Quick Links Section with new card design */}
      <section className="py-20 bg-brand-gray-light">
        <div className="container mx-auto px-6">
          <h2 className="section-title mb-12">Our Core Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickLinks.map((link) => (
              <Link key={link.name} href={link.href} className="group block">
                <div className="bg-white rounded-xl shadow-sm p-8 h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-2 border border-transparent group-hover:border-brand-accent/50">
                  <div className="text-brand-accent mb-4 bg-brand-accent/10 p-3 rounded-full w-max">{link.icon}</div>
                  <h3 className="text-xl font-bold font-heading text-brand-blue-dark mb-2">{link.name}</h3>
                  <div className="flex items-center gap-2 text-brand-accent font-semibold transition-transform duration-300 group-hover:translate-x-1">
                    <span>Learn More</span>
                    <FaArrowRight />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Learner Reviews Section */}
      <LearnerReviews />
    </div>
  );
}
