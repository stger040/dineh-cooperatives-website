'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-brown-800">
            Jon D Colvin Foundation
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/about" className="text-gray-700 hover:text-brown-600 transition-colors">
              About
            </Link>
            <Link href="/grants" className="text-gray-700 hover:text-brown-600 transition-colors">
              Grants
            </Link>
            <Link href="/reports" className="text-gray-700 hover:text-brown-600 transition-colors">
              Reports
            </Link>
            <Link href="/events" className="text-gray-700 hover:text-brown-600 transition-colors">
              Events
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-brown-600 transition-colors">
              Contact
            </Link>
            <Link 
              href="/donate" 
              className="bg-brown-600 text-white px-4 py-2 rounded-lg hover:bg-brown-700 transition-colors"
            >
              Donate
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/about" className="text-gray-700 hover:text-brown-600 transition-colors">
                About
              </Link>
              <Link href="/grants" className="text-gray-700 hover:text-brown-600 transition-colors">
                Grants
              </Link>
              <Link href="/reports" className="text-gray-700 hover:text-brown-600 transition-colors">
                Reports
              </Link>
              <Link href="/events" className="text-gray-700 hover:text-brown-600 transition-colors">
                Events
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-brown-600 transition-colors">
                Contact
              </Link>
              <Link 
                href="/donate" 
                className="bg-brown-600 text-white px-4 py-2 rounded-lg hover:bg-brown-700 transition-colors text-center"
              >
                Donate
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
} 