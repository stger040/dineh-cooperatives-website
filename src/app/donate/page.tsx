'use client'

import { useState } from 'react'

export default function DonatePage() {
  const [donationAmount, setDonationAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [donationType, setDonationType] = useState('general')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle donation submission here
    console.log('Donation submitted:', { donationAmount, customAmount, donationType })
    alert('Thank you for your donation! You will be redirected to our secure payment processor.')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-600 to-brown-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Make a Donation</h1>
            <p className="text-xl leading-relaxed">
              Support Navajo communities through education, cultural preservation, and economic development.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md border">
              <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
                Choose Your Donation
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Donation Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    What would you like to support? *
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="general"
                        checked={donationType === 'general'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-gray-700">General Fund - Support our overall mission</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="cultural"
                        checked={donationType === 'cultural'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-gray-700">Cultural Preservation - Language and tradition programs</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="education"
                        checked={donationType === 'education'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-gray-700">Education - Academic success and teacher training</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="donationType"
                        value="career"
                        checked={donationType === 'career'}
                        onChange={(e) => setDonationType(e.target.value)}
                        className="mr-3"
                      />
                      <span className="text-gray-700">Career Pathways - Workforce development programs</span>
                    </label>
                  </div>
                </div>

                {/* Donation Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Donation Amount *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {['25', '50', '100', '250'].map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setDonationAmount(amount)
                          setCustomAmount('')
                        }}
                        className={`p-3 border rounded-lg font-semibold transition-colors ${
                          donationAmount === amount
                            ? 'bg-brown-600 text-white border-brown-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-brown-500'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-700">$</span>
                    <input
                      type="number"
                      placeholder="Custom amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value)
                        setDonationAmount('')
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                      min="1"
                    />
                  </div>
                </div>

                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Your Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Tax Deduction */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Tax Deduction</h3>
                  <p className="text-sm text-gray-600">
                    Jon D Colvin Foundation is a 501(c)(3) nonprofit organization. 
                    Your donation is tax-deductible to the extent allowed by law. 
                    You will receive a receipt for your records.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!donationAmount && !customAmount}
                  className="w-full bg-brown-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-brown-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Continue to Payment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Impact of Donations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
              Your Donation Makes a Difference
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-3xl font-bold text-brown-600 mb-2">$25</div>
                <h3 className="text-lg font-semibold mb-2 text-brown-700">Supports a Student</h3>
                <p className="text-gray-600">
                  Provides school supplies and educational materials for one student for a month.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-3xl font-bold text-brown-600 mb-2">$100</div>
                <h3 className="text-lg font-semibold mb-2 text-brown-700">Funds a Workshop</h3>
                <p className="text-gray-600">
                  Covers the cost of a cultural preservation or career development workshop.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-3xl font-bold text-brown-600 mb-2">$500</div>
                <h3 className="text-lg font-semibold mb-2 text-brown-700">Sponsors a Program</h3>
                <p className="text-gray-600">
                  Supports a complete program serving multiple students and families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Give */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Other Ways to Give</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">Monthly Giving</h3>
                <p className="text-gray-600 mb-4">
                  Set up a recurring monthly donation to provide ongoing support for our programs.
                </p>
                <a href="/contact" className="text-brown-600 hover:text-brown-700 font-semibold">
                  Contact us to set up monthly giving →
                </a>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">Planned Giving</h3>
                <p className="text-gray-600 mb-4">
                  Include Jon D Colvin Foundation in your estate planning to create a lasting legacy.
                </p>
                <a href="/contact" className="text-brown-600 hover:text-brown-700 font-semibold">
                  Learn about planned giving →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 