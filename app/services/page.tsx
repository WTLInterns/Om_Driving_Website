import ServiceCard from "@/components/ServiceCard";
import { FaCar, FaMotorcycle, FaIdCard, FaFileSignature, FaTools, FaShieldAlt } from "react-icons/fa";

// --- SERVICES PAGE REDESIGN ---
// Using the new ServiceCard and a cleaner layout with section titles.

const drivingServices = [
  { title: "Basic", price: "₹4000" },
  { title: "With License", price: "₹8000" },
  { title: "2 Wheel", price: "₹9000" },
  { title: "Driving only", price: "₹4500" },
  { title: "2 Wheel (License only)", price: "₹2500" },
  { title: "4 Wheel (License only)", price: "₹3500" },
  { title: "3 Wheel", price: "₹4500" },
  { title: "AV", price: "₹10000" },
  { title: "Commercial", price: "₹13000" },
];

const otherServices = [
  { 
    title: "License Renewal", 
    icon: <FaIdCard size={24} />,
    details: ["Original License", "Aadhar Card", "Photo"]
  },
  { 
    title: "RRC (15 YEARS)", 
    icon: <FaFileSignature size={24} />,
    price: "Contact for Price",
    tat: "8 Days",
    details: ["Original RC", "Insurance", "PUC", "Aadhar Card"]
  },
  { 
    title: "Vehicle Services", 
    icon: <FaTools size={24} />,
    details: ["HP Cancel", "Vehicle Transfer", "Address Change", "NOC"]
  },
  { 
    title: "Insurance Services", 
    icon: <FaShieldAlt size={24} />,
    details: ["New Insurance", "Renewal", "Third Party", "Full Insurance"]
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-brand-gray-light py-20 animate-fade-in-up">
      <div className="container mx-auto px-6">
        <h1 className="section-title">Our Services</h1>
        <p className="section-subtitle mb-16">We offer a comprehensive range of driving and vehicle-related services to meet all your needs.</p>

        {/* Driving Services */}
        <section id="driving-services" className="mb-20">
          <h2 className="text-3xl font-bold font-heading mb-8 flex items-center gap-3"><FaCar className="text-brand-accent"/>Driving Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {drivingServices.map(service => (
              <ServiceCard 
                key={service.title}
                title={service.title}
                price={service.price}
                icon={<FaMotorcycle size={24} />}
              />
            ))}
          </div>
        </section>

        {/* Other Services */}
        <section id="other-services">
          <h2 className="text-3xl font-bold font-heading mb-8">Other Vehicle Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherServices.map(service => (
              <ServiceCard 
                key={service.title}
                title={service.title}
                icon={service.icon}
                price={service.price}
                details={service.details}
                tat={service.tat}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
