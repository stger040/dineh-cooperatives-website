export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-600 to-brown-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">Reports & Impact</h1>
            <p className="text-xl leading-relaxed">
              Transparency and accountability through comprehensive reporting and impact measurement.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
              Our Impact in 2024
            </h2>
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-brown-600 mb-2">$2.1M</div>
                <div className="text-gray-600">Total Grants Awarded</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brown-600 mb-2">47</div>
                <div className="text-gray-600">Projects Funded</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brown-600 mb-2">523</div>
                <div className="text-gray-600">Students Supported</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-brown-600 mb-2">89%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">
              Available Reports
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Annual Reports
                </h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive overview of our activities, impact, and financial performance.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>2024 Annual Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>2023 Annual Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>2022 Annual Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Financial Reports
                </h3>
                <p className="text-gray-600 mb-4">
                  Detailed financial statements, budgets, and grant distribution data.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Q4 2024 Financial Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Q3 2024 Financial Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Q2 2024 Financial Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Impact Reports
                </h3>
                <p className="text-gray-600 mb-4">
                  Stories of change, beneficiary testimonials, and program outcomes.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Cultural Preservation Impact</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Career Pathways Impact</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Academic Success Impact</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Compliance Reports
                </h3>
                <p className="text-gray-600 mb-4">
                  Regulatory filings, audit reports, and compliance documentation.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>2024 Audit Report</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Form 990 (2023)</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Compliance Summary</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Grant Reports
                </h3>
                <p className="text-gray-600 mb-4">
                  Detailed reports on grant programs, recipients, and outcomes.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Grant Recipients 2024</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Program Outcomes</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Stories</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4 text-brown-700">
                  Research & Data
                </h3>
                <p className="text-gray-600 mb-4">
                  Research studies, data analysis, and community needs assessments.
                </p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Community Needs Assessment</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Education Impact Study</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                  <div className="flex justify-between">
                    <span>Economic Development Data</span>
                    <a href="#" className="text-brown-600 hover:text-brown-700">Download</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Dashboard */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
              Interactive Dashboard
            </h2>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <p className="text-gray-600 text-center mb-8">
                Explore our impact data through interactive charts and visualizations.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4 text-brown-700">
                    Grant Distribution by Program
                  </h3>
                  <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart visualization coming soon</p>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-4 text-brown-700">
                    Impact Over Time
                  </h3>
                  <div className="bg-gray-100 h-48 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">Chart visualization coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Reports */}
      <section className="py-16 bg-brown-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Specific Reports?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us for custom reports, additional data, or specific information about our programs.
          </p>
          <a 
            href="/contact" 
            className="bg-white text-brown-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Request Custom Report
          </a>
        </div>
      </section>
    </div>
  )
} 