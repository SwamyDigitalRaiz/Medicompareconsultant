import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRightIcon,
  CheckCircleIcon,
  BriefcaseIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function Candidates() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-teal-600 transition">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Candidates</span>
          </div>
        </div>
      </div>

      {/* Header Image */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=400&fit=crop&q=80" 
              alt="Business handshake and collaboration" 
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-1">Partnership & Trust</h1>
              <p className="text-base text-white/90">Building lasting professional relationships</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
                  CANDIDATES
                </h2>
                <div className="w-20 h-1 bg-orange-500 mb-6"></div>

                {/* Content Paragraphs */}
                <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                  <p>
                    Our service for contractors is very much based upon developing long-term relationships and our consultants play a vital role in this process. We ensure that you have a regular, reliable point of contact, knowing your abilities and requirements enables us to make sure that our relationship with you is as positive and productive as possible.
                  </p>
                  <p>
                    We work with both PAYE and Limited Company contractors and we acknowledge that our contract staffing service is measured by our ability to fill a vacancy quickly and with the right resource. We therefore take time to ensure that the contractor is happy with the information passed on to him and that the positions offered meets with their personal expectations. We strongly believe in the importance of building good working relationships and developing trust both with our clients and contractors.
                  </p>
                  <p>
                    If you need help and advice on market trends or pay rates, we are here to help. Our turnaround time, accuracy, professionalism, and network of consultants, serving clients across the UK, Europe, and Middle Eastern countries like <strong className="text-gray-900">Saudi Arabia, the United Arab Emirates, and Qatar</strong>, make us a trusted partner for contractors seeking opportunities.
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-teal-50 rounded-lg p-6 border border-teal-100"
                  >
                    <BriefcaseIcon className="w-10 h-10 text-teal-600 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">PAYE & Limited Company</h3>
                    <p className="text-gray-700">
                      We work with both PAYE and Limited Company contractors, ensuring flexibility and compliance with your preferred working arrangement.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-orange-50 rounded-lg p-6 border border-orange-100"
                  >
                    <GlobeAltIcon className="w-10 h-10 text-orange-600 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Global Opportunities</h3>
                    <p className="text-gray-700">
                      Access opportunities across the UK, Europe, and Middle Eastern countries including Saudi Arabia, UAE, and Qatar.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* How Can We Help */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                  HOW CAN WE HELP
                </h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  If you're ready to get started, contact us today and let's hear more about your unique business!
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
                >
                  <span>CONTACT US</span>
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </Link>
              </motion.div>

              {/* Testimonial */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <svg className="w-8 h-8 text-teal-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h3.983v10h-9.984z"/>
                </svg>
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  "A great culture and a company that's growing in size and revenues. It's an exciting place to work, with plenty of room to grow, or blaze a new trail for yourself. Surrounded by very smart (and very nice) people. Must add very supportive Managers who guide step by step. Great company to get experience."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">FC</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Former Contractor</p>
                    <p className="text-sm text-gray-600">Oracle DBA/Security</p>
                  </div>
                </div>
              </motion.div>

              {/* Benefits List */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gradient-to-br from-teal-50 to-orange-50 rounded-xl p-6 border border-teal-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">Why Choose Us</h3>
                <ul className="space-y-3">
                  {[
                    'Long-term relationship focus',
                    'Regular, reliable point of contact',
                    'Quick vacancy filling',
                    'Market trend advice',
                    'Professional network',
                    'Global opportunities'
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircleIcon className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Candidates;

