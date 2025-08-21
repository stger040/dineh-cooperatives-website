'use client'

import { useState } from 'react'

export default function GrantsPage() {
  const [activeTab, setActiveTab] = useState('programs')

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-600 to-brown-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Grant Programs</h1>
            <p className="text-xl leading-relaxed">
              Supporting Navajo communities through strategic grant funding and program development.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => setActiveTab('programs')}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === 'programs'
                    ? 'bg-brown-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Grant Programs
              </button>
              <button
                onClick={() => setActiveTab('apply')}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === 'apply'
                    ? 'bg-brown-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Apply Now
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === 'resources'
                    ? 'bg-brown-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Resources
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'programs' && (
              <div>
                <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
                  Available Grant Programs
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-lg shadow-md border">
                    <h3 className="text-2xl font-semibold mb-4 text-brown-700">
                      Cultural Preservation Grants
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Support for Navajo language revitalization, traditional knowledge 
                      sharing, and cultural education programs.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><strong>Funding Range:</strong> $5,000 - $50,000</p>
                      <p><strong>Eligibility:</strong> Schools, nonprofits, community organizations</p>
                      <p><strong>Deadline:</strong> Rolling applications</p>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-lg shadow-md border">
                    <h3 className="text-2xl font-semibold mb-4 text-brown-700">
                      Career Pathways Grants
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Vocational training and workforce development programs in 
                      construction, manufacturing, and social assistance.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><strong>Funding Range:</strong> $10,000 - $100,000</p>
                      <p><strong>Eligibility:</strong> Training organizations, schools, employers</p>
                      <p><strong>Deadline:</strong> Quarterly cycles</p>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-lg shadow-md border">
                    <h3 className="text-2xl font-semibold mb-4 text-brown-700">
                      Academic Success Grants
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Programs promoting academic achievement, college preparation, 
                      and STEM education for Navajo students.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><strong>Funding Range:</strong> $3,000 - $25,000</p>
                      <p><strong>Eligibility:</strong> Schools, tutoring programs, educational nonprofits</p>
                      <p><strong>Deadline:</strong> Monthly cycles</p>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-lg shadow-md border">
                    <h3 className="text-2xl font-semibold mb-4 text-brown-700">
                      Teacher Training Grants
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Professional development, certification programs, and leadership 
                      training for educators and community leaders.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><strong>Funding Range:</strong> $2,000 - $30,000</p>
                      <p><strong>Eligibility:</strong> Educational institutions, training providers</p>
                      <p><strong>Deadline:</strong> Bi-monthly cycles</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'apply' && (
              <div>
                <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
                  Grant Application Portal
                </h2>
                <div className="max-w-2xl mx-auto">
                  <div className="bg-white p-8 rounded-lg shadow-md border">
                    <form className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Organization Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Contact Person *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Grant Program *
                        </label>
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent" required>
                          <option value="">Select a program</option>
                          <option value="cultural">Cultural Preservation Grants</option>
                          <option value="career">Career Pathways Grants</option>
                          <option value="academic">Academic Success Grants</option>
                          <option value="teacher">Teacher Training Grants</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Description *
                        </label>
                        <textarea
                          rows={4}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                          placeholder="Describe your project, goals, and expected impact..."
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Requested Amount *
                        </label>
                        <input
                          type="number"
                          min="0"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                          placeholder="$"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-brown-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-brown-700 transition-colors"
                      >
                        Submit Application
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div>
                <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
                  Grant Resources
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4 text-brown-700">
                      Application Guidelines
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Review eligibility requirements</li>
                      <li>• Prepare detailed project description</li>
                      <li>• Include budget breakdown</li>
                      <li>• Provide timeline and milestones</li>
                      <li>• Demonstrate community impact</li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4 text-brown-700">
                      Required Documents
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Organization profile</li>
                      <li>• Project budget</li>
                      <li>• Timeline and milestones</li>
                      <li>• Impact metrics</li>
                      <li>• Supporting materials</li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4 text-brown-700">
                      Evaluation Criteria
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Alignment with mission</li>
                      <li>• Community need and impact</li>
                      <li>• Feasibility and sustainability</li>
                      <li>• Innovation and creativity</li>
                      <li>• Organizational capacity</li>
                    </ul>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold mb-4 text-brown-700">
                      Contact & Support
                    </h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Email: grants@dinehcooperatives.org</li>
                      <li>• Phone: (555) 123-4567</li>
                      <li>• Office hours: Mon-Fri 9AM-5PM</li>
                      <li>• Application review: 4-6 weeks</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
} 