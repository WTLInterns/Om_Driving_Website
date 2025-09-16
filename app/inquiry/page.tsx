import InquiryForm from "@/components/InquiryForm";

// --- INQUIRY PAGE REDESIGN ---
// A cleaner presentation for the inquiry form.

export default function InquiryPage() {
  return (
    <div className="py-20 bg-brand-gray-light animate-fade-in-up">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-title">Inquiry Form</h1>
            <p className="section-subtitle">
              Interested in our services? Fill out the form below and we'll get back to you soon.
            </p>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg border border-brand-gray/20">
            <InquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
