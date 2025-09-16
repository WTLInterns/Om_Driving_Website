"use client";
import { useState, FormEvent } from 'react';
import { FaChevronDown, FaSpinner } from 'react-icons/fa';

// --- INQUIRY FORM REDESIGN ---
// A clean, modern form with improved input styling, focus states,
// and clearer validation messages.

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    address: '',
    phone: '',
    service: '',
  });
  const [errors, setErrors] = useState<Partial<typeof formData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const services = [
    "Driving Class",
    "2 Wheeler Training",
    "License Renewal",
    "RRC (15 Years)",
    "Vehicle Transfer",
    "Insurance",
  ];

  const validate = () => {
    const newErrors: Partial<typeof formData> = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required.";
    if (!formData.dob) newErrors.dob = "Date of Birth is required.";
    if (!formData.address) newErrors.address = "Address is required.";
    if (!formData.phone) {
      newErrors.phone = "Phone Number is required.";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone Number must be 10 digits.";
    }
    if (!formData.service) newErrors.service = "Please select a service.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      setSubmitError('');
      
      try {
        // Prepare data for API
        const apiData = {
          customerName: formData.fullName,
          phoneNumber: formData.phone,
          dateOfBirth: formData.dob,
          serviceOfInterest: formData.service,
          status: "INQUIRY"
        };

        const response = await fetch('http://localhost:8080/api/inquiries', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(apiData),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Inquiry submitted successfully:', result);
        setIsSubmitted(true);
        
        // Reset form
        setFormData({ fullName: '', dob: '', address: '', phone: '', service: '' });
        
      } catch (error) {
        console.error('Error submitting inquiry:', error);
        setSubmitError('Failed to submit inquiry. Please try again or contact us directly.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center p-10 bg-green-100/50 text-green-800 rounded-xl border border-green-200">
        <h3 className="text-2xl font-bold font-heading">Thank You!</h3>
        <p className="mt-2">Your inquiry has been submitted successfully. We will get back to you shortly.</p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="mt-4 text-brand-accent hover:text-brand-blue-dark font-medium underline"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Form fields with improved styling */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-brand-gray-dark mb-1">Full Name</label>
        <input type="text" id="fullName" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className={`w-full px-4 py-2.5 border rounded-lg bg-brand-gray-light/50 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all ${errors.fullName ? 'border-red-500' : 'border-brand-gray'}`} />
        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
      </div>
      <div>
        <label htmlFor="dob" className="block text-sm font-medium text-brand-gray-dark mb-1">Date of Birth</label>
        <input type="date" id="dob" value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} className={`w-full px-4 py-2.5 border rounded-lg bg-brand-gray-light/50 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all ${errors.dob ? 'border-red-500' : 'border-brand-gray'}`} />
        {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
      </div>
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-brand-gray-dark mb-1">Address</label>
        <input type="text" id="address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className={`w-full px-4 py-2.5 border rounded-lg bg-brand-gray-light/50 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all ${errors.address ? 'border-red-500' : 'border-brand-gray'}`} />
        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brand-gray-dark mb-1">Phone Number</label>
        <input type="tel" id="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className={`w-full px-4 py-2.5 border rounded-lg bg-brand-gray-light/50 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-brand-gray'}`} />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="service" className="block text-sm font-medium text-brand-gray-dark mb-1">Service Interested In</label>
        <div className="relative">
          <select id="service" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className={`w-full px-4 py-2.5 pr-12 border rounded-lg bg-brand-gray-light/50 focus:ring-2 focus:ring-brand-accent focus:border-brand-accent outline-none transition-all appearance-none ${errors.service ? 'border-red-500' : 'border-brand-gray'}`}>
            <option value="">Select a service...</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
            <FaChevronDown className="text-brand-gray-dark/60 text-sm" />
          </div>
        </div>
        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
      </div>
      
      {/* Error message */}
      {submitError && (
        <div className="p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
          <p className="text-sm">{submitError}</p>
        </div>
      )}
      
      {/* Redesigned submit button */}
      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-brand-accent text-brand-blue-dark font-bold py-3.5 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-accent/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <FaSpinner className="animate-spin" />
            Submitting...
          </>
        ) : (
          'Submit Inquiry'
        )}
      </button>
    </form>
  );
};

export default InquiryForm;
