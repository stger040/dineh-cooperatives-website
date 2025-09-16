'use client'

import { useState } from 'react'

interface GrantProgram {
  id: string
  title: string
  description: string
  shortDescription: string
  fundingRange: string
  eligibility: string
  deadline: string
  type: string
  icon: string
  color: string
  requirements: string[]
  applicationFields: {
    organization: boolean
    contact: boolean
    projectDescription: boolean
    budget: boolean
    timeline: boolean
    impact: boolean
    supportingDocs: boolean
  }
}

export default function GrantsPage() {
  const [activeTab, setActiveTab] = useState('programs')
  const [selectedGrant, setSelectedGrant] = useState<GrantProgram | null>(null)
  const [showApplication, setShowApplication] = useState(false)

  const grantPrograms: GrantProgram[] = [
    {
      id: 'cultural-preservation',
      title: 'Cultural Preservation Grants',
      description: 'Support for Navajo language revitalization, traditional knowledge sharing, cultural education programs, and community-based initiatives that strengthen cultural identity and heritage preservation.',
      shortDescription: 'Support for Navajo language revitalization and cultural education programs.',
      fundingRange: '$5,000 - $50,000',
      eligibility: 'Schools, nonprofits, community organizations, cultural centers',
      deadline: 'Rolling applications',
      type: 'Cultural',
      icon: '🏛️',
      color: 'from-amber-500 to-orange-600',
      requirements: [
        '501(c)(3) nonprofit status or educational institution',
        'Demonstrated cultural impact and community need',
        'Detailed project timeline and budget',
        'Letters of support from community leaders',
        'Measurable outcomes and evaluation plan'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    },
    {
      id: 'career-pathways',
      title: 'Career Pathways Grants',
      description: 'Vocational training and workforce development programs in construction, manufacturing, social assistance, healthcare, and technology sectors. Focus on job placement and career advancement for Navajo community members.',
      shortDescription: 'Vocational training and workforce development programs.',
      fundingRange: '$10,000 - $100,000',
      eligibility: 'Training organizations, schools, employers, workforce development agencies',
      deadline: 'Quarterly cycles (March, June, September, December)',
      type: 'Workforce',
      icon: '🔧',
      color: 'from-blue-500 to-indigo-600',
      requirements: [
        'Proven track record in workforce development',
        'Partnerships with local employers',
        'Job placement and retention metrics',
        'Industry-recognized certifications',
        'Support services for participants'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    },
    {
      id: 'academic-success',
      title: 'Academic Success Grants',
      description: 'Programs promoting academic achievement, college preparation, STEM education, tutoring services, and educational support for Navajo students from elementary through post-secondary levels.',
      shortDescription: 'Programs promoting academic achievement and college preparation.',
      fundingRange: '$3,000 - $25,000',
      eligibility: 'Schools, tutoring programs, educational nonprofits, after-school programs',
      deadline: 'Monthly cycles',
      type: 'Education',
      icon: '🎓',
      color: 'from-green-500 to-emerald-600',
      requirements: [
        'Educational institution or certified tutoring program',
        'Qualified instructors and curriculum',
        'Student progress tracking system',
        'Parent/guardian involvement plan',
        'Academic performance benchmarks'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    },
    {
      id: 'teacher-training',
      title: 'Teacher Training Grants',
      description: 'Professional development, certification programs, leadership training, and continuing education for educators, administrators, and community leaders working with Navajo students and communities.',
      shortDescription: 'Professional development and certification programs for educators.',
      fundingRange: '$2,000 - $30,000',
      eligibility: 'Educational institutions, training providers, professional development organizations',
      deadline: 'Bi-monthly cycles',
      type: 'Professional Development',
      icon: '👩‍🏫',
      color: 'from-purple-500 to-violet-600',
      requirements: [
        'Accredited training provider or educational institution',
        'Qualified instructors and curriculum',
        'Continuing education credits available',
        'Practical application components',
        'Follow-up support and mentoring'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    },
    {
      id: 'community-development',
      title: 'Community Development Grants',
      description: 'Infrastructure projects, community facilities, economic development initiatives, and programs that strengthen community capacity and improve quality of life for Navajo communities.',
      shortDescription: 'Infrastructure and community capacity building projects.',
      fundingRange: '$15,000 - $75,000',
      eligibility: 'Community organizations, tribal entities, local governments, nonprofits',
      deadline: 'Semi-annual cycles (April, October)',
      type: 'Community',
      icon: '🏘️',
      color: 'from-teal-500 to-cyan-600',
      requirements: [
        'Community support and involvement',
        'Feasibility study and project plan',
        'Long-term sustainability plan',
        'Environmental impact assessment',
        'Community benefit documentation'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    },
    {
      id: 'health-wellness',
      title: 'Health & Wellness Grants',
      description: 'Mental health services, substance abuse prevention, physical wellness programs, traditional healing practices, and healthcare access initiatives for Navajo communities.',
      shortDescription: 'Mental health, wellness, and healthcare access programs.',
      fundingRange: '$8,000 - $40,000',
      eligibility: 'Healthcare providers, mental health organizations, wellness programs, traditional healers',
      deadline: 'Quarterly cycles',
      type: 'Health',
      icon: '🏥',
      color: 'from-red-500 to-pink-600',
      requirements: [
        'Licensed healthcare provider or certified program',
        'Cultural sensitivity and traditional healing integration',
        'Confidentiality and privacy protocols',
        'Outcome measurement and reporting',
        'Community outreach and engagement'
      ],
      applicationFields: {
        organization: true,
        contact: true,
        projectDescription: true,
        budget: true,
        timeline: true,
        impact: true,
        supportingDocs: true
      }
    }
  ]

  const handleGrantClick = (grant: GrantProgram) => {
    setSelectedGrant(grant)
    setShowApplication(true)
    setActiveTab('apply')
  }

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
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {grantPrograms.map((grant) => (
                    <div
                      key={grant.id}
                      onClick={() => handleGrantClick(grant)}
                      className="bg-white p-6 rounded-xl shadow-lg border hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 group"
                    >
                      {/* Grant Icon and Type */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${grant.color} flex items-center justify-center text-2xl`}>
                          {grant.icon}
                        </div>
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          {grant.type}
                        </span>
                      </div>

                      {/* Grant Title */}
                      <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-brown-600 transition-colors">
                        {grant.title}
                      </h3>

                      {/* Short Description */}
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {grant.shortDescription}
                      </p>

                      {/* Key Details */}
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <span className="font-medium text-gray-700 w-20">Funding:</span>
                          <span className="text-green-600 font-semibold">{grant.fundingRange}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium text-gray-700 w-20">Deadline:</span>
                          <span>{grant.deadline}</span>
                        </div>
                      </div>

                      {/* Click to Apply Button */}
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Click to apply</span>
                          <svg className="w-4 h-4 text-brown-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Call to Action */}
                <div className="mt-12 text-center">
                  <div className="bg-gradient-to-r from-brown-50 to-amber-50 p-8 rounded-xl border border-brown-200">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      Ready to Make a Difference?
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                      Our grant programs support a wide range of initiatives that strengthen Navajo communities. 
                      Click on any grant above to start your application process.
                    </p>
                    <button
                      onClick={() => setActiveTab('resources')}
                      className="bg-brown-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-brown-700 transition-colors"
                    >
                      View Application Resources
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'apply' && (
              <div>
                {selectedGrant ? (
                  <div>
                    {/* Selected Grant Header */}
                    <div className="mb-8">
                      <div className="flex items-center mb-4">
                        <button
                          onClick={() => {
                            setSelectedGrant(null)
                            setShowApplication(false)
                            setActiveTab('programs')
                          }}
                          className="mr-4 p-2 text-gray-600 hover:text-brown-600 transition-colors"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${selectedGrant.color} flex items-center justify-center text-2xl mr-4`}>
                          {selectedGrant.icon}
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-gray-800">{selectedGrant.title}</h2>
                          <p className="text-gray-600">{selectedGrant.type} Grant</p>
                        </div>
                      </div>
                    </div>

                    {/* Grant Details */}
                    <div className="grid lg:grid-cols-3 gap-8 mb-8">
                      <div className="lg:col-span-2">
                        <div className="bg-white p-6 rounded-xl shadow-lg border">
                          <h3 className="text-xl font-semibold mb-4 text-gray-800">Grant Description</h3>
                          <p className="text-gray-600 leading-relaxed mb-6">{selectedGrant.description}</p>
                          
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold text-gray-700 mb-2">Funding Range</h4>
                              <p className="text-green-600 font-semibold text-lg">{selectedGrant.fundingRange}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-700 mb-2">Application Deadline</h4>
                              <p className="text-gray-600">{selectedGrant.deadline}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-700 mb-2">Eligibility</h4>
                              <p className="text-gray-600">{selectedGrant.eligibility}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-700 mb-2">Grant Type</h4>
                              <p className="text-gray-600">{selectedGrant.type}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="bg-white p-6 rounded-xl shadow-lg border">
                          <h3 className="text-xl font-semibold mb-4 text-gray-800">Requirements</h3>
                          <ul className="space-y-2">
                            {selectedGrant.requirements.map((requirement, index) => (
                              <li key={index} className="flex items-start">
                                <svg className="w-5 h-5 text-brown-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                <span className="text-sm text-gray-600">{requirement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Application Form */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border">
                      <h3 className="text-2xl font-bold mb-6 text-gray-800">Application Form</h3>
                      <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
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
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Project Description *
                          </label>
                          <textarea
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            placeholder="Describe your project, goals, timeline, and expected impact..."
                            required
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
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
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Project Timeline
                            </label>
                            <input
                              type="text"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                              placeholder="e.g., 6 months, 1 year"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Budget Breakdown
                          </label>
                          <textarea
                            rows={3}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            placeholder="Provide a detailed breakdown of how funds will be used..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expected Impact
                          </label>
                          <textarea
                            rows={3}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            placeholder="Describe the expected outcomes and community impact..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Supporting Documents
                          </label>
                          <input
                            type="file"
                            multiple
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-transparent"
                            accept=".pdf,.doc,.docx"
                          />
                          <p className="text-sm text-gray-500 mt-1">
                            Upload any supporting documents (budget, timeline, letters of support, etc.)
                          </p>
                        </div>

                        <div className="pt-6 border-t border-gray-200">
                          <button
                            type="submit"
                            className="w-full bg-brown-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-brown-700 transition-colors"
                          >
                            Submit Application for {selectedGrant.title}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <h2 className="text-3xl font-bold mb-8 text-gray-800">
                      Grant Application Portal
                    </h2>
                    <div className="bg-white p-8 rounded-xl shadow-lg border max-w-2xl mx-auto">
                      <p className="text-gray-600 mb-6">
                        Please select a grant program from the "Grant Programs" tab to begin your application.
                      </p>
                      <button
                        onClick={() => setActiveTab('programs')}
                        className="bg-brown-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-brown-700 transition-colors"
                      >
                        View Available Grants
                      </button>
                    </div>
                  </div>
                )}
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
                      <li>• Email: grants@jdcfoundation.org</li>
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