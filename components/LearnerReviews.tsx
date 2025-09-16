"use client";
import { useState } from 'react';
import Image from 'next/image';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// --- LEARNER REVIEWS SECTION ---
// A professional testimonials section with carousel functionality

interface Review {
  id: number;
  name: string;
  image: string;
  rating: number;
  review: string;
}

const LearnerReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample reviews data - you can replace with your actual data
  const reviews: Review[] = [
    
    {
      id: 1,
      name: "Rahul Patel",
      image: "/people5.jpg",
      rating: 5,
      review: "Best driving school in the area. The 2-wheeler training was fantastic and helped me gain confidence on the road. Highly recommended!"
    },
    {
      id: 2,
      name: "Priya Sharma",
      image: "/people2.webp", // Add your images to public/reviews/
      rating: 5,
      review: "Excellent driving school! The instructors are very patient and professional. I passed my test on the first attempt thanks to their thorough training."
    },
    {
      id: 3,
      name: "Vikram Kumar",
      image: "/people7.jpg",
      rating: 5,
      review: "Amazing experience with the driving classes. The instructors are knowledgeable and the training vehicles are well-maintained."
    },
    
    {
      id: 5,
      name: "Ajay Gupta",
      image: "/farmer12.jpg",
      rating: 4,
      review: "Completed my driving course here and it was excellent. The staff is friendly and the teaching methods are very effective."
    },

    {
      id: 4,
      name: "Anjali Singh",
      image: "/people10.jpg",
      rating: 5,
      review: "Professional service and great value for money. The license renewal process was smooth and hassle-free. Thank you OM Driving School!"
    },
    
    {
      id: 6,
      name: "Arjun Reddy",
      image: "/people3.avif",
      rating: 5,
      review: "Great driving school with experienced instructors. They helped me overcome my fear of driving and now I'm a confident driver."
    }
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(reviews.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };

  const getCurrentReviews = () => {
    const startIndex = currentIndex * itemsPerPage;
    return reviews.slice(startIndex, startIndex + itemsPerPage);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`text-sm ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-section-gradient">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="typography-h2 text-brand-blue-dark mb-4">
            Our Learners Say...
          </h2>
          <p className="typography-body-lg text-brand-gray-dark max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our successful learners have to say about their experience with OM Driving School.
          </p>
        </div>

        {/* Reviews Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-brand-accent text-brand-blue-dark p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
            aria-label="Previous reviews"
          >
            <FaChevronLeft className="text-lg group-hover:text-brand-blue-dark" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-brand-accent text-brand-blue-dark p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
            aria-label="Next reviews"
          >
            <FaChevronRight className="text-lg group-hover:text-brand-blue-dark" />
          </button>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8">
            {getCurrentReviews().map((review, index) => (
              <div
                key={review.id}
                className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 group animate-fade-in-up hover-lift"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* User Image */}
                <div className="flex justify-center mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-brand-accent/20 group-hover:ring-brand-accent/40 transition-all duration-300">
                    <Image
                      src={review.image}
                      alt={review.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        // Fallback to placeholder if image not found
                        const target = e.target as HTMLImageElement;
                        target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzIiIGZpbGw9IiNGM0Y0RjYiLz4KPGNpcmNsZSBjeD0iMzIiIGN5PSIyNCIgcj0iOCIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTYgNTJDMTYgNDQgMjMuMTYzNCAzOCAzMiAzOEM0MC44MzY2IDM4IDQ4IDQ0IDQ4IDUyVjU2SDE2VjUyWiIgZmlsbD0iIzlDQTNBRiIvPgo8L3N2Zz4K";
                      }}
                    />
                  </div>
                </div>

                {/* User Name */}
                <h3 className="text-lg font-semibold text-brand-blue-dark text-center mb-2 group-hover:text-brand-accent transition-colors duration-300">
                  {review.name}
                </h3>

                {/* Star Rating */}
                <div className="flex justify-center gap-1 mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Review Text */}
                <p className="text-brand-gray-dark text-sm leading-relaxed text-center">
                  "{review.review}"
                </p>

                {/* Decorative gradient border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-accent via-brand-blue to-brand-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl"></div>
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-brand-accent scale-125'
                    : 'bg-brand-gray hover:bg-brand-accent/60'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnerReviews;
