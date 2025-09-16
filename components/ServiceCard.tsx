import { FC, ReactNode } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

// --- SERVICE CARD REDESIGN ---
// A premium card design with better spacing, typography, and hover effects.
// Details are now presented as a clean checklist.

interface ServiceCardProps {
  title: string;
  price?: string;
  details?: string[];
  tat?: string;
  icon: ReactNode;
}

const ServiceCard: FC<ServiceCardProps> = ({ title, price, details, tat, icon }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8 flex flex-col h-full border border-brand-gray/20 hover:border-brand-accent hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-4 mb-5">
        <div className="text-brand-accent bg-brand-accent/10 p-3 rounded-full">
          {icon}
        </div>
        <h3 className="text-xl font-bold font-heading text-brand-blue-dark">{title}</h3>
      </div>
      
      {price && <p className="text-4xl font-bold font-heading text-brand-blue-dark mb-5">{price}</p>}
      
      {details && (
        <ul className="space-y-3 text-brand-gray-dark mb-6 flex-grow">
          {details.map((item, index) => (
            <li key={index} className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      
      {tat && (
        <p className="mt-auto text-sm font-semibold text-brand-gray-dark/70 pt-4 border-t border-brand-gray">
          Turnaround Time: <span className="text-brand-blue-dark">{tat}</span>
        </p>
      )}
    </div>
  );
};

export default ServiceCard;
