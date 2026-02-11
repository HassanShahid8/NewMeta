"use client"

import { Star } from "lucide-react"

const reviews = [
  {
    project: "LLM Integration and Social Media Engagement Automation Developer",
    rating: 5.0,
    date: "Jul 10, 2025 - Aug 16, 2025",
    review: "Al Rayan is great to work with, creative, detail oriented and great at problem solving. Highly recommend!",
  },
  {
    project: "Setup Automated Feed for Amazon Sales Data Attribution",
    rating: 5.0,
    date: "Aug 16, 2025 - Oct 21, 2025",
    review: "Great to work with! We are very happy with our project collaboration.",
  },
  {
    project: "Very small Shopify Customisation: Add auto-scroll feature to existing Collection List",
    rating: 4.0,
    date: "Apr 27, 2025 - Nov 6, 2025",
    review: "Some hiccups with the project, but AI kept working on the job until it was complete.",
  },
  {
    project: "AI Chatbot and Live Chat Setup for Shopify Store",
    rating: 5.0,
    date: "Apr 2, 2025 - Jun 27, 2025",
    review: "Excellent work on implementing our AI chatbot solution. Very professional!",
  },
  {
    project: "META Marketing API Integration consultation",
    rating: 5.0,
    date: "Mar 25, 2025 - Jul 2, 2025",
    review: "Outstanding expertise in META API integration. Delivered beyond expectations.",
  },
  {
    project: "Online Tech Support for Lenovo Windows Microphone Issue",
    rating: 5.0,
    date: "Oct 27, 2025 - Nov 4, 2025",
    review: "Quick and efficient technical support. Problem solved in no time!",
  },
  {
    project: "On call support help for programming",
    rating: 5.0,
    date: "Apr 27, 2025 - Sep 24, 2025",
    review: "Reliable on-call support. Always available when needed.",
  },
  {
    project: "Spline Webflow Expert",
    rating: 5.0,
    date: "Jun 16, 2025 - Jun 17, 2025",
    review: "Rayan is super easy to work with and very kind. Thank you for your help!!",
  },
  {
    project: "Updated Post--AI Agent Backend Integration Work",
    rating: 5.0,
    date: "Mar 20, 2025 - Jun 10, 2025",
    review: "Excellent AI agent backend integration. Professional and efficient work delivery.",
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? "fill-amber-400 text-amber-400"
              : star - 0.5 <= rating
                ? "fill-amber-400/50 text-amber-400"
                : "fill-gray-300 text-gray-300"
          }`}
        />
      ))}
      <span className="ml-2 text-sm font-semibold text-[#1a1a1a]">{rating.toFixed(1)}</span>
    </div>
  )
}

export function ClientReviews() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block bg-[#1a1a1a] text-white text-xs sm:text-sm px-4 py-1.5 rounded-full mb-4">
            CLIENT REVIEWS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
            What Our <span className="italic font-serif">Clients</span> Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real feedback from real clients. See why businesses trust metamorph for their digital solutions.
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-16 mb-12 sm:mb-16">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#1a1a1a]">50+</div>
            <div className="text-gray-500 text-sm">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#1a1a1a]">4.9</div>
            <div className="text-gray-500 text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#1a1a1a]">100%</div>
            <div className="text-gray-500 text-sm">Client Satisfaction</div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
            >
              {/* Rating */}
              <StarRating rating={review.rating} />
              
              {/* Project Title */}
              <h3 className="font-semibold text-[#1a1a1a] mt-4 mb-2 line-clamp-2 min-h-[3rem]">
                {review.project}
              </h3>
              
              {/* Date */}
              <p className="text-xs text-gray-400 mb-3">{review.date}</p>
              
              {/* Review Text */}
              <p className="text-gray-600 text-sm leading-relaxed">
                "{review.review}"
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Trusted by clients worldwide for web development, AI solutions, and digital transformation.
          </p>
        </div>
      </div>
    </section>
  )
}
