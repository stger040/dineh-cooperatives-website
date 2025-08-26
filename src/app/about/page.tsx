export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-600 to-brown-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">About Jon D Colvin Foundation</h1>
            <p className="text-xl leading-relaxed">
              Supporting Navajo communities through education, cultural preservation, and economic development.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  We support Navajo students, educators, and communities through programs 
                  that preserve cultural identity and expand opportunity. Our work focuses 
                  on four key areas: Teacher & Workforce Training, Advancing Educational 
                  Equity, Cultural Preservation, and Career Pathways.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We invest in schools, nonprofits, and community organizations that 
                  revitalize Navajo language, strengthen intergenerational learning, 
                  and build skills for in-demand careers.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Vision</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  A future where Navajo communities thrive through strong educational 
                  foundations, preserved cultural heritage, and sustainable economic 
                  opportunities that honor traditional values while embracing innovation.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We envision a world where every Navajo student has access to quality 
                  education that celebrates their identity and prepares them for success 
                  in both traditional and modern contexts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Areas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Our Program Areas
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Cultural Preservation
                </h3>
                <p className="text-gray-600 mb-4">
                  Supporting Navajo language revitalization and intergenerational learning 
                  through community-based programs and educational initiatives.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Language immersion programs</li>
                  <li>• Traditional knowledge sharing</li>
                  <li>• Cultural events and celebrations</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Career Pathways
                </h3>
                <p className="text-gray-600 mb-4">
                  Vocational education and training in construction, manufacturing, 
                  social assistance, and other in-demand fields.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Skills training programs</li>
                  <li>• Job placement assistance</li>
                  <li>• Industry partnerships</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Academic Success
                </h3>
                <p className="text-gray-600 mb-4">
                  Promoting academic achievement and equitable learning environments 
                  for Navajo students at all levels.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Tutoring and mentoring</li>
                  <li>• College preparation</li>
                  <li>• STEM education support</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Teacher Training
                </h3>
                <p className="text-gray-600 mb-4">
                  Supporting educator development and workforce readiness across 
                  various sectors and educational levels.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Professional development</li>
                  <li>• Certification programs</li>
                  <li>• Leadership training</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12 text-gray-800">Our Impact</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-brown-600 mb-2">500+</div>
                <div className="text-gray-600">Students Supported</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-brown-600 mb-2">50+</div>
                <div className="text-gray-600">Community Partners</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-brown-600 mb-2">$2M+</div>
                <div className="text-gray-600">Grants Awarded</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-brown-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Get Involved</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join us in supporting Navajo communities through education, 
            cultural preservation, and economic development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/grants" 
              className="bg-white text-brown-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Apply for Grants
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-brown-800 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
} 