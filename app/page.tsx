"use client"

import { Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { FeaturedJobs } from "@/components/featured-jobs"
import { DreamCompanies } from "@/components/dream-companies"
import { ExpertiseAdvice } from "@/components/expertise-advice"
import { CareerMentoring } from "@/components/career-mentoring"
import { ClientReviews } from "@/components/client-reviews"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f5f5] to-[#e8e8e8]">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <main className="relative px-4 sm:px-6 md:px-12 pt-8 sm:pt-12 pb-12 sm:pb-20">
        {/* Badge */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <span className="bg-white/60 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium text-[#1a1a1a] text-center">
            METAMORPH - TRANSFORMING IDEAS INTO DIGITAL REALITY
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#1a1a1a] max-w-4xl mx-auto leading-tight px-2">
          We Build{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#1a1a1a]">Powerful Digital</span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              height="12"
              viewBox="0 0 200 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 8C50 2 150 2 198 8"
                stroke="#1a1a1a"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          Solutions
          <br />
          That Drive Business Growth
        </h1>

        {/* Subheading */}
        <p className="text-center text-[#1a1a1a]/70 max-w-2xl mx-auto mt-4 sm:mt-6 text-sm sm:text-base md:text-lg px-2">
          metamorph is your trusted partner for custom web development, intelligent AI solutions, 
          and stunning UI/UX designs. We transform your ideas into digital excellence.
        </p>

        {/* Floating Elements */}
        <div className="absolute top-20 left-8 md:left-20 hidden md:block">
          <div className="w-12 h-12 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
        </div>

        <div className="absolute top-32 left-16 md:left-32 hidden md:block">
          <div className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center bg-white/50">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        <div className="absolute top-20 right-8 md:right-20 hidden md:block">
          <div className="w-12 h-12 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
        </div>

        <div className="absolute top-32 right-16 md:right-32 hidden md:block">
          <div className="w-10 h-10 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </div>

        {/* Profile Images */}
        <div className="absolute top-16 left-1/4 hidden lg:block">
          <div className="w-14 h-14 rounded-full overflow-hidden border-3 border-white shadow-lg">
            <Image
              src="/images/founder.jpeg"
              alt="CEO"
              width={56}
              height={56}
              className="object-cover object-[center_25%]"
            />
          </div>
        </div>

        <div className="absolute top-56 right-1/4 hidden lg:block">
          <div className="w-12 h-12 rounded-full overflow-hidden border-3 border-white shadow-lg">
            <Image
              src="/images/ceo.jpeg"
              alt="Founder"
              width={48}
              height={48}
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mt-6 sm:mt-10 px-2">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-2xl sm:rounded-full shadow-lg p-3 sm:p-2 sm:pl-6 gap-3 sm:gap-0">
            <div className="flex items-center flex-1">
              <Search className="w-5 h-5 text-gray-400 mr-2 sm:mr-0" />
              <input
                type="text"
                placeholder="Tell us about your project..."
                className="flex-1 px-2 sm:px-4 py-2 sm:py-3 outline-none text-[#1a1a1a] bg-transparent text-sm sm:text-base"
              />
            </div>
            <Link href="/signup" className="bg-[#1a1a1a] text-white px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-[#333] transition-colors text-sm sm:text-base w-full sm:w-auto text-center">
              Start Your Project
            </Link>
          </div>

          {/* Popular Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
            <span className="text-[#1a1a1a]/60 text-xs sm:text-sm">metamorph Expertise:</span>
            <Link href="/services" className="text-xs sm:text-sm text-[#1a1a1a] hover:underline font-medium">
              Custom Web Apps
            </Link>
            <Link href="/services" className="text-xs sm:text-sm text-[#1a1a1a] hover:underline font-medium">
              AI Integration
            </Link>
            <Link href="/services" className="text-xs sm:text-sm text-[#1a1a1a] hover:underline font-medium">
              Brand Design
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto mt-10 sm:mt-16 px-2">
          <div className="text-center p-3 sm:p-4 bg-white/50 rounded-xl">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">500+</div>
            <div className="text-[#1a1a1a]/60 mt-1 text-xs sm:text-sm md:text-base">Projects Completed</div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-white/50 rounded-xl">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">150+</div>
            <div className="text-[#1a1a1a]/60 mt-1 text-xs sm:text-sm md:text-base">Happy Clients</div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-white/50 rounded-xl">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">50+</div>
            <div className="text-[#1a1a1a]/60 mt-1 text-xs sm:text-sm md:text-base">AI Solutions Built</div>
          </div>
          <div className="text-center p-3 sm:p-4 bg-white/50 rounded-xl">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">10+</div>
            <div className="text-[#1a1a1a]/60 mt-1 text-xs sm:text-sm md:text-base">Years Experience</div>
          </div>
        </div>
      </main>

      {/* Trusted By Section with Curved Wave */}
      <section className="relative">
        <div className="bg-[#1a1a1a] pt-8 sm:pt-12 pb-16 sm:pb-20 px-4 sm:px-6">
          <p className="text-center text-white/70 mb-6 sm:mb-8 text-xs sm:text-sm tracking-wider">
            metamorph Core Expertise
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-16">
            <span className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide">Web Development</span>
            <span className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide">UI/UX Design</span>
            <span className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide">AI Solutions</span>
          </div>
        </div>
        
        {/* White curved wave at bottom */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden translate-y-[1px]">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0L60 10C120 20 240 40 360 50C480 60 600 60 720 55C840 50 960 40 1080 35C1200 30 1320 30 1380 30L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <FeaturedJobs />

      {/* Dream Companies Section */}
      <DreamCompanies />

      {/* Expertise Advice Section */}
      <ExpertiseAdvice />

      {/* Career Mentoring Section */}
      <CareerMentoring />

      {/* Client Reviews Section */}
      <ClientReviews />

      {/* Footer Section */}
      <Footer />
    </div>
  )
}
