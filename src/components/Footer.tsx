import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Dineh Cooperatives Inc.</h3>
            <p className="text-gray-300 mb-4">
              Supporting Navajo students, educators, and communities through programs 
              that preserve cultural identity and expand opportunity.
            </p>
            <div className="flex space-x-4">
              <Link href="/donate" className="bg-brown-600 text-white px-6 py-2 rounded-lg hover:bg-brown-700 transition-colors">
                Donate Now
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/grants" className="text-gray-300 hover:text-white transition-colors">
                  Grant Programs
                </Link>
              </li>
              <li>
                <Link href="/reports" className="text-gray-300 hover:text-white transition-colors">
                  Reports & Impact
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <p>Email: info@dinehcooperatives.org</p>
              <p>Phone: (555) 123-4567</p>
              <p>Address: Navajo Nation</p>
            </div>
            <div className="mt-4">
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                Contact Us →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Dineh Cooperatives Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
} 