import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-brown-600 to-brown-800 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Jon D Colvin Foundation
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              We support Navajo students, educators, and communities through programs 
              that preserve cultural identity and expand opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/grants" 
                className="bg-white text-brown-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Apply for Grants
              </Link>
              <Link 
                href="/donate" 
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-brown-800 transition-colors"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed text-center">
              Our mission is rooted in four key areas: Teacher & Workforce Training, 
              Advancing Educational Equity, Cultural Preservation, and Career Pathways. 
              We invest in schools, nonprofits, and community organizations that revitalize 
              Navajo language, strengthen intergenerational learning, and build skills for 
              in-demand careers.
            </p>
          </div>
        </div>
      </section>

      {/* Program Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Our Program Areas
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-brown-700">
                Cultural Preservation
              </h3>
              <p className="text-gray-600">
                Supporting Navajo language revitalization and intergenerational learning.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-brown-700">
                Career Pathways
              </h3>
              <p className="text-gray-600">
                Vocational education and training in construction, manufacturing, and social assistance.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-brown-700">
                Academic Success
              </h3>
              <p className="text-gray-600">
                Promoting academic achievement and equitable learning environments.
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-brown-700">
                Teacher Training
              </h3>
              <p className="text-gray-600">
                Supporting educator development and workforce readiness across sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Quick Links
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link 
              href="/about" 
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2 text-brown-700">About Us</h3>
              <p className="text-gray-600">Learn about our history, mission, and impact.</p>
            </Link>
            <Link 
              href="/reports" 
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2 text-brown-700">Reports & Impact</h3>
              <p className="text-gray-600">View our latest reports and impact metrics.</p>
            </Link>
            <Link 
              href="/contact" 
              className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2 text-brown-700">Contact</h3>
              <p className="text-gray-600">Get in touch with our team.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
