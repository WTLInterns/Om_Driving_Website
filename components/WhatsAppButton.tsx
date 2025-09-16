import { FaWhatsapp } from 'react-icons/fa';

// --- WHATSAPP BUTTON REDESIGN ---
// An animated, attention-grabbing floating action button.

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/911234567890" // Replace with your actual WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Contact us on WhatsApp"
    >
      <div className="relative flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-lg group-hover:bg-green-600 transition-all duration-300 hover:scale-110">
        {/* Pulsing animation rings */}
        <div className="absolute w-full h-full bg-green-500/30 rounded-full animate-ping"></div>
        <div className="absolute w-full h-full bg-green-500/20 rounded-full animate-pulse"></div>
        
        <FaWhatsapp size={28} className="text-white relative z-10" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
