"use client"

import Image from "next/image"
import Link from "next/link"
import { Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"

const teamMembers = [
  {
    name: "CEO",
    role: "CEO",
    image: "/images/founder.jpeg",
    skills: ["Leadership", "Strategy"],
    imagePosition: "object-[center_25%]",
  },
  {
    name: "Founder",
    role: "Founder",
    image: "/images/ceo.jpeg",
    skills: ["Vision", "Innovation"],
    imagePosition: "object-[center_30%]",
  },
  {
    name: "Business Developer",
    role: "Business Developer",
    image: "/images/business-developer.jpeg",
    skills: ["Sales", "Partnerships"],
    imagePosition: "object-[center_15%]",
  },
  {
    name: "Social Media Manager",
    role: "Social Media Manager",
    image: "/images/social-media-manager.jpeg",
    skills: ["Marketing", "Content"],
    imagePosition: "object-[center_10%]",
  },
  {
    name: "Web Developer",
    role: "Web Developer",
    image: "/images/web-developer.jpeg",
    skills: ["React", "Next.js"],
    imagePosition: "object-[center_20%]",
  },
]

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#f5f5f5] to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block bg-[#1a1a1a] text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            METAMORPH DIGITAL EXPERTS
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-4 sm:mb-6 leading-tight">
            The <span className="italic font-serif">Talented Minds</span> Powering<br className="hidden sm:block" /> metamorph's Innovation
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
            At metamorph, our world-class team of developers, AI specialists, and designers work together 
            to deliver transformative digital solutions that help businesses thrive in the digital age.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">50+</div>
              <div className="text-gray-500 text-xs sm:text-sm">metamorph Experts</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">12</div>
              <div className="text-gray-500 text-xs sm:text-sm">Global Offices</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">10+</div>
              <div className="text-gray-500 text-xs sm:text-sm">Years Experience</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">500+</div>
              <div className="text-gray-500 text-xs sm:text-sm">Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-3">
              metamorph <span className="italic font-serif">Core Team</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
              These are the brilliant minds behind metamorph's success - each expert dedicated to delivering exceptional digital solutions
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="relative rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer aspect-[3/4]"
              >
                {/* Full Image */}
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className={`object-cover group-hover:scale-110 transition-transform duration-500 ${member.imagePosition || "object-center"}`}
                />

                {/* Name always visible at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12 transition-opacity duration-300 group-hover:opacity-0">
                  <h3 className="font-bold text-lg text-white">{member.name}</h3>
                  <p className="text-white/80 text-sm">{member.role}</p>
                </div>

                {/* Hover Overlay with Details */}
                <div className="absolute inset-0 bg-black/75 backdrop-blur-sm flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  {/* Name and Available Badge */}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="font-bold text-lg text-white">{member.name}</h3>
                    <span className="bg-white text-black text-xs px-2 py-0.5 rounded font-medium">
                      Available
                    </span>
                  </div>
                  
                  {/* Role */}
                  <p className="text-white/90 text-sm flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full shrink-0" />
                    {member.role}
                  </p>
                  
                  {/* Company */}
                  <p className="text-white/70 text-sm flex items-center gap-1.5 mb-3">
                    <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    metamorph
                  </p>
                  
                  {/* Skills */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {member.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="bg-white/20 text-white text-xs px-2 py-1 rounded border border-white/30"
                      >
                        {skill}
                      </span>
                    ))}
                    <span className="bg-white/20 text-white text-xs px-2 py-1 rounded border border-white/30">
                      +6
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="bg-[#1a1a1a] py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Why Work at <span className="italic font-serif">metamorph</span>?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
              At metamorph, we've built a culture where innovation meets excellence. Here's what makes us different.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Cutting-Edge Technology</h3>
              <p className="text-gray-400 text-sm">
                metamorph team members work with the latest technologies - React, Next.js, AI/ML, and more to build innovative solutions.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Collaborative Environment</h3>
              <p className="text-gray-400 text-sm">
                metamorph's diverse global team collaborates seamlessly across 12 countries to deliver world-class digital solutions.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-white/10 sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Career Growth</h3>
              <p className="text-gray-400 text-sm">
                metamorph invests in your growth with continuous learning opportunities, mentorship, and clear career progression paths.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Team Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
            Become Part of <span className="italic font-serif">metamorph</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mb-6 sm:mb-8">
            metamorph is always seeking exceptional talent to join our growing team. If you're passionate about 
            web development, AI, or design, we'd love to hear from you. Shape the future of digital innovation with us.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a href="https://linktr.ee/MetaMorphai1?utm_source=linktree_profile_share&ltsid=3898cba0-3428-454a-97fe-3bae20c9b39a" target="_blank" rel="noopener noreferrer">
              <Button className="bg-[#1a1a1a] hover:bg-[#333] text-white px-6 sm:px-8 py-5 sm:py-6 rounded-full font-semibold text-sm sm:text-base w-full sm:w-auto">
                Join metamorph Team
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="mailto:careers@metamorph.com" className="flex items-center gap-2 text-gray-600 hover:text-[#1a1a1a] transition-colors text-sm sm:text-base">
              <Mail className="w-4 h-4" />
              careers@metamorph.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1117] py-10 sm:py-12 px-4 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/metamorph-logo.png"
                alt="metamorph logo"
                width={32}
                height={32}
                className="rounded-full"
              />
              <span className="text-white font-bold">metamorph</span>
            </Link>
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">Home</Link>
              <Link href="/services" className="text-gray-400 hover:text-white text-sm transition-colors">Services</Link>
              <Link href="/portfolio" className="text-gray-400 hover:text-white text-sm transition-colors">Portfolio</Link>
              <Link href="/team" className="text-gray-400 hover:text-white text-sm transition-colors">Team</Link>
            </nav>
            <p className="text-gray-500 text-xs sm:text-sm">
              © 2024 metamorph. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
