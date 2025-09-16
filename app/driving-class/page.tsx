import { FaClock, FaRoad, FaCheckCircle, FaStar } from "react-icons/fa";

// --- DRIVING CLASS PAGE REDESIGN ---
// Improved layout, better visual hierarchy, and a special highlight for the popular evening slot.

const benefits = [
  "Experienced and patient instructors",
  "Structured curriculum for all skill levels",
  "Focus on defensive driving techniques",
  "Flexible scheduling to fit your life",
  "Modern, dual-control vehicles for your safety",
  "Preparation for road tests and license exams",
];

export default function DrivingClassPage() {
  return (
    <div className="py-20 bg-brand-gray-light animate-fade-in-up">
      <div className="container mx-auto px-6">
        <h1 className="section-title">Driving Class Details</h1>
        <p className="section-subtitle mb-16">Everything you need to know about our driving programs.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Schedule Details */}
          <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-sm border border-brand-gray/20">
            <h2 className="text-2xl font-bold font-heading mb-6 flex items-center gap-3"><FaClock className="text-brand-accent" /> Training Schedule</h2>
            <p className="text-brand-gray-dark mb-6">We offer flexible time slots to accommodate your schedule.</p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 border border-brand-gray rounded-lg">
                <h3 className="font-bold text-lg font-heading text-brand-blue-dark">Morning Slots</h3>
                <p className="text-gray-600">7:00 AM - 12:00 PM</p>
              </div>
              <div className="p-6 border border-brand-gray rounded-lg">
                <h3 className="font-bold text-lg font-heading text-brand-blue-dark">Evening Slots</h3>
                <p className="text-gray-600">4:00 PM - 7:00 PM</p>
              </div>
              {/* --- HIGHLIGHTED SLOT --- */}
              <div className="sm:col-span-2 p-6 border-2 border-brand-accent rounded-lg bg-brand-accent/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 px-3 py-1 bg-brand-accent text-brand-blue-dark text-xs font-bold rounded-bl-lg">POPULAR</div>
                <h3 className="font-bold text-lg font-heading text-brand-blue-dark">Special Evening Slot</h3>
                <p className="text-gray-700 font-semibold">7:00 PM - 9:00 PM</p>
              </div>
            </div>
          </div>

          {/* Duration & Practical Details */}
          <div className="bg-brand-blue-dark text-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold font-heading mb-6 flex items-center gap-3 text-white"><FaRoad className="text-brand-accent" /> Course Details</h2>
            <ul className="space-y-4 text-brand-gray-light">
              <li className="flex items-start gap-3"><strong>Duration:</strong> <span>2-4 weeks, package dependent.</span></li>
              <li className="flex items-start gap-3"><strong>Practicals:</strong> <span>Daily 1-hour sessions.</span></li>
              <li className="flex items-start gap-3"><strong>Theory:</strong> <span>Traffic signs, safety & mechanics.</span></li>
            </ul>
          </div>
        </div>

        {/* Benefits Section */}
        <section>
          <h2 className="section-title mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4 border border-brand-gray/20 hover:bg-brand-gray-light transition-colors">
                <FaCheckCircle className="text-green-500 text-3xl flex-shrink-0" />
                <p className="text-brand-gray-dark">{benefit}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
