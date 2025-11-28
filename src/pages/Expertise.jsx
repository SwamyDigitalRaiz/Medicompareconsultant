import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRightIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function Expertise() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const expertiseAreas = [
    'Technology Strategy and Roadmaps',
    'Business Architects',
    'Business Analysts',
    'Change Management',
    'Enterprise-wide information specialists',
    'PMO Design and Effectiveness',
    'Project Managers',
    'System Engineer',
    'Project Management',
    'OS system-level software',
    'Embedded systems',
    'DevOps',
    'All Telecommunications Skills',
    'Helpdesk Process',
    'Design and Management',
    'Hardware engineer',
    'Network designer',
    'IT Security, data storage and disaster recovery',
    'NOC metrics and reporting',
    'Vendor Management',
    'Application programmer',
    'Data managers and analysts',
    'Database Admin',
    'Trainer',
    'Software architect',
    'Web designer, developer',
    'Multimedia architect',
    'Website and Intranet Development Teams',
    'SEO and Keywords Analysis',
    'Helpdesk Process Design and Management',
    'Quality Assurance',
    'Research and System Selection',
    'ERP Suites',
    'SAP all modules',
    'Oracle EBS',
    'Artificial intelligence (AI)'
  ];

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
            <span className="text-gray-900 font-medium">Our Expertise</span>
          </div>
        </div>
      </div>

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
                {/* Image */}
                <div className="relative rounded-xl overflow-hidden shadow-2xl mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop&q=80" 
                    alt="Our Expertise - Team collaboration" 
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
                  OUR EXPERTISE
                </h2>
                <div className="w-20 h-1 bg-orange-500 mb-6"></div>

                {/* Introductory Text */}
                <div className="space-y-4 text-gray-700 leading-relaxed text-lg mb-6">
                  <p>
                    <strong className="text-gray-900">An International Company Providing Solutions in the UK and Abroad.</strong> Based in the UK, GoAhead Consulting works with clients in UK, EU and in Middle Eastern counties like <strong className="text-gray-900">Saudi Arabia, the United Arab Emirates, and Qatar</strong>. With a deep understanding and an extensive expertise in modern technology, we work to offer resources in the following areas and so much more throughout the massive world of Information Technology.
                  </p>
                </div>

                {/* Specialization Statement */}
                <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-r-lg mb-8">
                  <p className="text-gray-900 font-semibold text-lg">
                    We are specialists in finding best quality resources whatever may be the skills, with the shortest deployment time onsite between <strong className="text-teal-700">7 to 10 days</strong> (subject to signing of paperwork and formalities required).
                  </p>
                </div>

                {/* Expertise List */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Areas of Expertise</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {expertiseAreas.map((area, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                        className="flex items-start space-x-3"
                      >
                        <CheckCircleIcon className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{area}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Our Mission */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-teal-600 mb-4 uppercase tracking-wide">
                  OUR MISSION
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Our mission is simple; we're looking to ensure that our clients and all major stakeholders maximize their profits, generate revenue, and achieve real growth by simply ensuring that their IT systems are updated, current, and optimized for today's business world.
                </p>
              </motion.div>

              {/* Our Vision */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-2xl font-bold text-teal-600 mb-4 uppercase tracking-wide">
                  OUR VISION
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We like to envision ourselves as more than just another IT consulting company; in our minds, we're working to ensure that our clients are well-prepared to take advantage of everything that modern technology and the age of digital has to offer.
                </p>
              </motion.div>

              {/* How Can We Help */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-xl p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold text-teal-700 mb-4 uppercase tracking-wide">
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
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >
                <svg className="w-8 h-8 text-teal-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h3.983v10h-9.984z"/>
                </svg>
                <p className="text-gray-700 leading-relaxed mb-4 italic">
                  "At GoAhead Consulting, they never afraid of new/difficult to find skills. Their resources have both knowledge, experience and the know how to perform tasks assigned in a highly competitive environment. Every individual knows their role and have the means to perform it exceptionally well."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">D</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Director</p>
                    <p className="text-sm text-gray-600">Director, AM International</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Expertise;

