import Link from 'next/link';
import Image from 'next/image';

// --- HERO REDESIGN ---
// A more dynamic hero section with a gradient background, improved typography,
// and styled CTA buttons with hover effects.

const Hero = () => {
  return (
    <div className="relative bg-brand-blue-dark text-white overflow-hidden">
      {/* Subtle background pattern defined in tailwind.config.ts */}
      <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
      <div className="relative container mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white leading-tight mb-4">
              Learn to Drive with <span className="text-brand-accent">Confidence</span>
            </h1>
            <p className="text-lg text-brand-gray-light mb-8 max-w-xl mx-auto md:mx-0">
              Welcome to New OM Driving School, your first step towards becoming a safe and skilled driver. We offer a variety of courses tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Link href="/services" className="bg-brand-accent text-brand-blue-dark font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Our Services
              </Link>
              <Link href="/contact" className="bg-white/10 border-2 border-white/50 text-white font-bold py-3 px-8 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                Contact Us
              </Link>
            </div>
          </div>
          {/* Image */}
          <div className="relative hidden md:block animate-fade-in-up [animation-delay:0.2s]">
             <Image 
              src="/Driving.jpg" 
              alt="Illustration of a person learning to drive" 
              width={500} 
              height={500}
              className="rounded-lg drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
