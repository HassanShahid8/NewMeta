"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="relative">
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
          <Image
            src="/metamorph-logo.png"
            alt="metamorph logo"
            width={40}
            height={40}
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
          />
          <span className="text-lg sm:text-xl font-bold text-[#1a1a1a]">metamorph</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 xl:gap-8">
          <Link href="/services" className="text-[#1a1a1a] hover:opacity-80 font-medium">
            Services
          </Link>
          <Link href="/portfolio" className="text-[#1a1a1a] hover:opacity-80 font-medium">
            Portfolio
          </Link>
          <Link href="/team" className="text-[#1a1a1a] hover:opacity-80 font-medium">
            Our Team
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Sign In/Up */}
          <Link href="/signin" className="hidden sm:block px-3 sm:px-5 py-2 border-2 border-[#1a1a1a] rounded-lg font-medium text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-colors text-sm sm:text-base">
            Sign In
          </Link>
          <Link href="/signup" className="hidden sm:block px-3 sm:px-5 py-2 bg-[#1a1a1a] text-white rounded-lg font-medium hover:bg-[#333] transition-colors text-sm sm:text-base">
            Sign Up
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1a1a1a] hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-50">
          <nav className="flex flex-col px-4 py-4">
            <Link 
              href="/services" 
              className="text-[#1a1a1a] hover:bg-gray-50 font-medium py-3 px-4 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              href="/portfolio" 
              className="text-[#1a1a1a] hover:bg-gray-50 font-medium py-3 px-4 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portfolio
            </Link>
            <Link 
              href="/team" 
              className="text-[#1a1a1a] hover:bg-gray-50 font-medium py-3 px-4 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Our Team
            </Link>
            <div className="border-t border-gray-100 mt-3 pt-3 flex flex-col gap-2">
              <Link 
                href="/signin" 
                className="text-center px-4 py-2.5 border-2 border-[#1a1a1a] rounded-lg font-medium text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link 
                href="/signup" 
                className="text-center px-4 py-2.5 bg-[#1a1a1a] text-white rounded-lg font-medium hover:bg-[#333] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
