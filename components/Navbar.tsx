"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';

// --- ENHANCED NAVBAR WITH ANIMATIONS ---
// A modern, responsive navbar with attractive animations and micro-interactions

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/driving-class', label: 'Driving Class' },
    { href: '/contact', label: 'Contact' },
  ];

  // Effect to handle scroll detection for styling
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ease-out ${hasScrolled ? 'bg-white/95 shadow-lg backdrop-blur-md border-b border-brand-gray/20' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Enhanced Logo with hover animation */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-full">
            <Image 
              src="/logo-placeholder.svg" 
              alt="New OM Driving School Logo" 
              width={45} 
              height={45} 
              className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>
          <span className="text-xl font-bold font-heading text-brand-blue-dark group-hover:text-brand-accent transition-colors duration-300">
            New OM Driving School
          </span>
        </Link>

        {/* Desktop Menu with enhanced animations */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`relative font-medium text-brand-blue-dark/70 hover:text-brand-blue-dark transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105 after:absolute after:bottom-[-6px] after:left-1/2 after:transform after:-translate-x-1/2 after:h-[3px] after:bg-gradient-to-r after:from-brand-accent after:to-brand-accent/60 after:rounded-full after:transition-all after:duration-300 ${isActive ? 'after:w-full text-brand-blue-dark' : 'after:w-0 hover:after:w-full'}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link.label}
              </Link>
            );
          })}
          {/* Floating CTA Button with enhanced animations */}
          <Link 
            href="/inquiry" 
            className="relative bg-gradient-to-r from-brand-accent to-brand-accent/80 text-brand-blue-dark font-bold py-3 px-6 rounded-full hover:from-brand-accent/90 hover:to-brand-accent transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl group overflow-hidden"
          >
            <span className="relative z-10">Inquire Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent to-brand-accent/60 rounded-full blur opacity-30 group-hover:opacity-70 transition-opacity duration-300"></div>
          </Link>
        </div>

        {/* Enhanced Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="relative text-brand-blue-dark focus:outline-none p-2 rounded-lg hover:bg-brand-gray-light/50 transition-all duration-300 transform hover:scale-110"
          >
            <div className="relative w-6 h-6">
              <FaBars 
                size={24} 
                className={`absolute inset-0 transition-all duration-300 ${isOpen ? 'opacity-0 rotate-180 scale-75' : 'opacity-100 rotate-0 scale-100'}`} 
              />
              <FaTimes 
                size={24} 
                className={`absolute inset-0 transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-75'}`} 
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Enhanced Mobile Menu (Drawer) with staggered animations */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-all duration-500 ease-out md:hidden border-l border-brand-gray/20 z-50 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col gap-6 h-full">
          <button 
            onClick={() => setIsOpen(false)} 
            className="self-end text-brand-blue-dark mb-6 p-2 rounded-lg hover:bg-brand-gray-light/50 transition-all duration-300 transform hover:scale-110 hover:rotate-90"
          >
            <FaTimes size={24} />
          </button>
          
          <div className="flex flex-col gap-6"> 
            {navLinks.map((link, index) => (
              <Link 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className={`text-lg font-medium text-brand-blue-dark/80 hover:text-brand-blue-dark transition-all duration-300 transform hover:translate-x-2 hover:scale-105 py-2 px-4 rounded-lg hover:bg-brand-gray-light/30 ${isOpen ? 'animate-slideInRight' : ''}`}
                style={{ animationDelay: `${index * 100 + 200}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          <Link 
            href="/inquiry" 
            onClick={() => setIsOpen(false)} 
            className={`mt-8 text-center bg-gradient-to-r from-brand-accent to-brand-accent/80 text-brand-blue-dark font-bold py-4 px-8 rounded-full hover:from-brand-accent/90 hover:to-brand-accent transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${isOpen ? 'animate-slideInRight' : ''}`}
            style={{ animationDelay: '600ms' }}
          >
            Inquire Now
          </Link>
        </div>
      </div>
      
      {/* Enhanced backdrop with fade animation */}
      <div 
        onClick={() => setIsOpen(false)} 
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      ></div>
      
      {/* Animated gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform origin-left transition-all duration-700 ${
        hasScrolled ? 'scale-x-100' : 'scale-x-0'
      }`}></div>
    </header>
  );
};

export default Navbar;
