import Image from "next/image"

export function ExpertiseAdvice() {
  return (
    <section className="bg-[#0f172a] py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white italic mb-3 sm:mb-4 px-2">
          The metamorph <span className="text-white">Approach</span>
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm max-w-md mx-auto px-2">
          At metamorph, we follow a proven methodology that ensures 
          every project delivers exceptional results and measurable ROI
        </p>
      </div>

      {/* Paper Plane Icon */}
      <div className="absolute top-16 sm:top-20 right-4 sm:right-12 md:right-24 hidden sm:block">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transform rotate-12 sm:w-[60px] sm:h-[60px]"
        >
          <path d="M22 2L11 13" />
          <path d="M22 2L15 22L11 13L2 9L22 2Z" />
        </svg>
      </div>

      {/* Plus Icon */}
      <div className="absolute bottom-12 sm:bottom-16 left-4 sm:left-12 md:left-24 hidden sm:block">
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sm:w-[40px] sm:h-[40px]"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative max-w-5xl mx-auto">
        {/* Center Image */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="w-32 h-32 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-3 sm:border-4 border-white">
            <Image
              src="/images/founder.jpeg"
              alt="CEO"
              width={224}
              height={224}
              className="w-full h-full object-cover object-[center_25%]"
            />
          </div>
        </div>

        {/* Advice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16 px-2">
          {/* Item 1 - Top Left */}
          <div className="flex gap-3 sm:gap-4 items-start">
            <span className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-600">1</span>
            <div>
              <h3 className="text-white font-bold mb-1 sm:mb-2 text-sm sm:text-base">Discovery & Strategy:</h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                metamorph starts every project with deep
                research and strategic planning to ensure
                we understand your goals and target audience
              </p>
            </div>
          </div>

          {/* Item 3 - Top Right */}
          <div className="flex gap-3 sm:gap-4 items-start md:text-right md:flex-row-reverse">
            <span className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-600">3</span>
            <div>
              <h3 className="text-white font-bold mb-1 sm:mb-2 text-sm sm:text-base">Development & Integration:</h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                metamorph engineers build scalable solutions
                using cutting-edge technologies including
                React, Next.js, AI/ML, and cloud services
              </p>
            </div>
          </div>

          {/* Item 2 - Bottom Left */}
          <div className="flex gap-3 sm:gap-4 items-start">
            <span className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-600">2</span>
            <div>
              <h3 className="text-white font-bold mb-1 sm:mb-2 text-sm sm:text-base">Design & Prototyping:</h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                metamorph designers create stunning, 
                user-centric interfaces that drive engagement
                and deliver exceptional user experiences
              </p>
            </div>
          </div>

          {/* Item 4 - Bottom Right */}
          <div className="flex gap-3 sm:gap-4 items-start md:text-right md:flex-row-reverse">
            <span className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-600">4</span>
            <div>
              <h3 className="text-white font-bold mb-1 sm:mb-2 text-sm sm:text-base">Launch & Growth:</h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                metamorph provides ongoing support, optimization,
                and scaling solutions to ensure your digital
                products continue to grow and succeed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
