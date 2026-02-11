"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  const [email, setEmail] = useState("")

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert(`Subscribed with: ${email}`)
      setEmail("")
    }
  }

  return (
    <footer className="bg-[#0f1117]">
      {/* Explore Your Next Career Move Section */}
      <div className="relative px-4 sm:px-6 py-12 sm:py-16 md:py-24">
        {/* Decorative X icon */}
        <div className="absolute left-4 sm:left-8 md:left-20 top-1/2 -translate-y-1/2 hidden sm:block">
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-10 sm:h-10">
            <path d="M10 10L30 30M30 10L10 30" stroke="#4a4a4a" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        {/* Decorative sparkle icons */}
        <div className="absolute right-4 sm:right-8 md:right-20 top-1/2 -translate-y-1/2 flex flex-col gap-2 hidden sm:flex">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-8 sm:h-8">
            <path d="M16 0L17.5 14.5L32 16L17.5 17.5L16 32L14.5 17.5L0 16L14.5 14.5L16 0Z" fill="#f5a623" />
          </svg>
          <svg width="12" height="12" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-4 sm:w-4 sm:h-4">
            <path d="M16 0L17.5 14.5L32 16L17.5 17.5L16 32L14.5 17.5L0 16L14.5 14.5L16 0Z" fill="#f5a623" />
          </svg>
        </div>

        <div className="max-w-2xl mx-auto text-center px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
            Ready to <span className="text-white italic font-serif">Transform</span> Your Business?
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm mb-6 sm:mb-8 max-w-lg mx-auto">
            Join 150+ businesses that have partnered with metamorph to achieve digital excellence. 
            Let's build something extraordinary together.
          </p>
          <a href="https://linktr.ee/MetaMorphai1?utm_source=linktree_profile_share&ltsid=3898cba0-3428-454a-97fe-3bae20c9b39a" target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 sm:px-8 py-4 sm:py-6 font-semibold text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none">
              Start Your metamorph Journey
            </Button>
          </a>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="border-t border-gray-800 px-4 sm:px-6 py-8 sm:py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Logo and Description */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <Image
                src="/metamorph-logo.png"
                alt="metamorph logo"
                width={40}
                height={40}
                className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
              />
              <span className="text-white font-bold text-lg sm:text-xl">metamorph</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
              metamorph is a leading digital agency specializing in 
              custom web development, AI integration, and beautiful 
              UI/UX design. We turn ideas into digital reality.
            </p>
            <p className="text-gray-500 text-xs">
              ©2024 metamorph. All Rights Reserved.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:pl-20">
            <h4 className="text-white font-semibold mb-3 sm:hidden">Quick Links</h4>
            <nav className="flex flex-row sm:flex-col gap-4 sm:gap-3 flex-wrap">
              <Link href="/" className="text-gray-300 hover:text-white text-sm transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-gray-300 hover:text-white text-sm transition-colors">
                Services
              </Link>
              <Link href="/portfolio" className="text-gray-300 hover:text-white text-sm transition-colors">
                Portfolio
              </Link>
              <Link href="/team" className="text-gray-300 hover:text-white text-sm transition-colors">
                Our Team
              </Link>
            </nav>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="text-white font-bold text-lg sm:text-xl mb-1 sm:mb-2">
              Join the metamorph
            </h3>
            <h3 className="text-white font-bold text-lg sm:text-xl mb-3 sm:mb-4">
              Newsletter
            </h3>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border border-gray-600 text-white placeholder:text-gray-500 rounded-md flex-1 text-sm"
              />
              <Button 
                type="submit" 
                className="bg-white hover:bg-gray-200 text-black rounded-md px-3 sm:px-4"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  )
}
