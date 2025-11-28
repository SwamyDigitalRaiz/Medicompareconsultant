import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  UserGroupIcon,
  Cog6ToothIcon,
  ChatBubbleLeftRightIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function Services() {
  useEffect(() => {
    // Force re-render to ensure animations trigger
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
            <span className="text-gray-900 font-medium">Services</span>
          </div>
        </div>
      </div>

      {/* IT Staffing Section */}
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
                  IT STAFFING
                </h2>
                <div className="w-20 h-1 bg-orange-500 mb-6"></div>

                {/* Image */}
                <div className="relative rounded-xl overflow-hidden shadow-2xl mb-8">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop&q=80" 
                    alt="IT Staffing - Global network of professionals" 
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Text Content */}
                <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                  <p>
                    GoAhead Consulting understands the level of talent and skills required to serve in an IT project in today's business world where the technology changes often. With that said, we work with clients to attract high-level talent and place them into your business or organization as high-calibre IT professionals.
                  </p>
                  <p>
                    In addition, we also work to provide our clients with IT staff for individual projects, or short-term consultants. Our team ensures that every professional we place has the expertise and experience needed to drive your projects to success.
                  </p>
                </div>

                {/* Read More Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
                >
                  <span>READ MORE</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </motion.button>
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
            </div>
          </div>
        </div>
      </section>

      {/* IT Outsourcing Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              IT OUTSOURCING
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Image */}
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=80" 
                  alt="IT Outsourcing - Innovation network" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-lg text-gray-700 leading-relaxed">
                  IT outsourcing, business processing outsourcing and knowledge process outsourcing are now becoming common business practices. Forward thinking organisations engage in outsourcing as they recognize that some activities are not core to their business, and can be achieved more effectively, from both the angles cost and time can be saved by using a specialist.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We often work with clients as outsourced specialists who are better equipped to handle the day to day IT monitoring and maintenance tasks than your in-house team. We typically offer two different models for our outsourcing services, one where our specialists come to you and another where our specialists work remotely to meet your needs.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
                >
                  <span>READ MORE</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Consulting Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              CONSULTING
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Content */}
              <div className="space-y-4">
                <p className="text-lg text-gray-700 leading-relaxed">
                  As Hyams (1971) described 'Ideal Consulting' is not a consultation. It is a working-together, a voluntary meeting of minds and union of energies whose prime aim is to seek a 'truth'. In such meetings both parties are familiar with each other's basic language.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  At GoAhead Consulting, we offer more than just consulting services. In fact, we act as an extension of your organization, providing you a trusting partner to handle all of your IT needs. So, if you're looking to modernize your IT infrastructure, manage your day to day systems, or design a brand new network, you can count on us to stand by your side every step of the way.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
                >
                  <span>READ MORE</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Image */}
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80" 
                  alt="Consulting - Business meeting" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;

