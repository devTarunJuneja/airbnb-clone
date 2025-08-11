import React from "react";

const reviews = [
  {
    name: "Aarav S.",
    location: "Mumbai, India",
    review: "Absolutely loved my stay! The place was spotless and the host was incredibly welcoming.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya M.",
    location: "Pune, India",
    review: "The view from the balcony was breathtaking! Will definitely visit again.",
    rating: 4.5,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul K.",
    location: "Delhi, India",
    review: "One of the best Airbnb experiences I’ve ever had. Highly recommended!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Simran T.",
    location: "Goa, India",
    review: "Perfect weekend getaway! Loved every bit of my stay.",
    rating: 4.5,
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

export default function ReviewSection() {
  return (
    <div className="bg-gray-50 py-12 overflow-hidden">
      <h2 className="text-3xl font-bold text-center mb-8">What Our Guests Say</h2>

      {/* Outer container for animation */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-scroll">
          {/* Repeat reviews twice for seamless loop */}
          {[...reviews, ...reviews].map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 mx-3 flex-shrink-0"
              style={{ width: "280px", height: "220px" }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h3 className="font-semibold">{review.name}</h3>
                  <p className="text-gray-500 text-sm">{review.location}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-3 leading-snug">{review.review}</p>
              <div className="flex">
                {Array.from({ length: Math.floor(review.rating) }, (_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
                {review.rating % 1 !== 0 && <span className="text-yellow-400 text-lg">☆</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 20s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
