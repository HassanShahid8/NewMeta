"use client"

import { Search, ChevronDown, SlidersHorizontal, MapPin } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  {
    name: "CEO",
    role: "CEO",
    company: "metamorph",
    skills: ["Leadership", "Strategy", "+6"],
    image: "/images/founder.jpeg",
    imagePosition: "object-[center_25%]",
  },
  {
    name: "Founder",
    role: "Founder",
    company: "metamorph",
    skills: ["Vision", "Innovation", "+6"],
    image: "/images/ceo.jpeg",
    imagePosition: "object-[center_30%]",
  },
  {
    name: "Business Developer",
    role: "Business Developer",
    company: "metamorph",
    skills: ["Sales", "Partnerships", "+6"],
    image: "/images/business-developer.jpeg",
    imagePosition: "object-[center_15%]",
  },
  {
    name: "Social Media Manager",
    role: "Social Media Manager",
    company: "metamorph",
    skills: ["Marketing", "Content", "+6"],
    image: "/images/social-media-manager.jpeg",
    imagePosition: "object-[center_10%]",
  },
  {
    name: "Web Developer",
    role: "Web Developer",
    company: "metamorph",
    skills: ["React", "Next.js", "+6"],
    image: "/images/web-developer.jpeg",
    imagePosition: "object-[center_20%]",
  },
]

const mentors = teamMembers; // Declare the mentors variable

function GiftBoxIcon() {
  return (
    <svg width="80" height="90" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="30" width="70" height="55" rx="4" fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="2"/>
      <rect x="0" y="20" width="80" height="15" rx="3" fill="#1a1a1a"/>
      <rect x="35" y="20" width="10" height="65" fill="#666666"/>
      <path d="M40 20C40 20 25 5 20 10C15 15 30 20 40 20Z" fill="#666666"/>
      <path d="M40 20C40 20 55 5 60 10C65 15 50 20 40 20Z" fill="#666666"/>
      <path d="M40 0L42 8L50 8L44 13L46 21L40 16L34 21L36 13L30 8L38 8L40 0Z" fill="#666666"/>
    </svg>
  )
}

function MentorCard({ mentor }: { mentor: typeof mentors[0] }) {
  return (
    <div className="relative rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer aspect-[3/4]">
      {/* Full Image */}
      <Image
        src={mentor.image || "/placeholder.svg"}
        alt={mentor.name}
        fill
        className={`object-cover group-hover:scale-110 transition-transform duration-500 ${mentor.imagePosition || "object-center"}`}
      />

      {/* Name always visible at bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12 transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="font-bold text-lg text-white">{mentor.name}</h3>
        <p className="text-white/80 text-sm">{mentor.role}</p>
      </div>

      {/* Hover Overlay with Details */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h3 className="font-bold text-white text-lg">{mentor.name}</h3>
          <span className="bg-white text-black text-xs px-2 py-0.5 rounded">Available</span>
        </div>
        <p className="text-white/90 text-sm flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
          {mentor.role}
        </p>
        <p className="text-white/70 text-sm flex items-center gap-1.5 mb-3">
          <MapPin className="w-3 h-3 shrink-0" />
          {mentor.company}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {mentor.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-white/20 text-white text-xs px-2 py-1 rounded border border-white/30"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function CareerMentoring() {
  return (
    <section className="py-10 sm:py-16 px-4 sm:px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 sm:mb-10">
          <div className="mb-4 sm:mb-6 md:mb-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-3 sm:mb-4">
              The metamorph Team:{" "}
              <br className="hidden sm:block" />
              <span className="text-[#1a1a1a] font-black">50+ Digital Experts</span>
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm max-w-md">
              metamorph's talented team of developers, AI engineers, and designers are passionate about bringing your vision to life
            </p>
          </div>
          <div className="hidden md:block shrink-0">
            <GiftBoxIcon />
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10 border-b border-gray-200 pb-4 sm:pb-6">
          <div className="flex items-center gap-3 flex-1 w-full bg-gray-50 sm:bg-transparent rounded-lg sm:rounded-none p-3 sm:p-0">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search metamorph experts by name, role, or skills..."
              className="flex-1 outline-none text-gray-600 placeholder:text-gray-400 text-sm bg-transparent"
            />
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="flex items-center justify-center gap-2 text-gray-500 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-sm flex-1 sm:flex-none">
              Expertise
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="p-2 text-gray-500 border border-gray-300 rounded-lg sm:border-0">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {teamMembers.map((member, index) => (
            <MentorCard key={index} mentor={member} />
          ))}
        </div>
      </div>
    </section>
  )
}
