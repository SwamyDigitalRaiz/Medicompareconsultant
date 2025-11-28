import { Link } from 'react-router-dom';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon 
} from '@heroicons/react/24/outline';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8">
          {/* Logo and Social Media */}
          <div>
            <div className="mb-6">
              <div className="flex flex-col">
                <div className="flex items-center mb-1">
                  <span className="text-3xl font-bold text-orange-500">C</span>
                  <svg className="w-7 h-7 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <span className="text-3xl font-bold text-teal-500">goahead</span>
                </div>
                <span className="text-lg font-bold text-orange-500 uppercase tracking-wide">CONSULTING</span>
              </div>
            </div>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:text-orange-400 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:text-orange-400 transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Site Map */}
          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wide">SITE MAP</h4>
            <div className="grid grid-cols-2 gap-2">
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link to="/" className="hover:text-teal-400 transition-colors">Home</Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-teal-400 transition-colors">Services</Link>
                </li>
                <li>
                  <Link to="/expertise" className="hover:text-teal-400 transition-colors">Our Expertise</Link>
                </li>
              </ul>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link to="/about" className="hover:text-teal-400 transition-colors">About Us</Link>
                </li>
                <li>
                  <Link to="/candidates" className="hover:text-teal-400 transition-colors">Candidates</Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-teal-400 transition-colors">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wide">CONTACT INFO</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <PhoneIcon className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+442030049717" className="hover:text-teal-400 transition-colors block">
                    +44 203 004 9717
                  </a>
                  <a href="tel:+442031372218" className="hover:text-teal-400 transition-colors block">
                    +44 203 137 2218
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <EnvelopeIcon className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <a 
                  href="mailto:info@goaheadconsulting.co.uk" 
                  className="hover:text-teal-400 transition-colors break-all"
                >
                  info@goaheadconsulting.co.uk
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPinIcon className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>
                  142 Lodge Road, Southampton SO14 6QR, United Kingdom
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © Since 2009, GoAhead Consulting Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

