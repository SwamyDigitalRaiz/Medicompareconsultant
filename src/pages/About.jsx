import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { 
  CheckCircleIcon,
  UserGroupIcon,
  BriefcaseIcon,
  ArrowRightIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function About() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ opacity: 1, y: 0 });
  }, [controls]);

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
            <span className="text-gray-900 font-medium">About Us</span>
          </div>
        </div>
      </div>

      {/* Hero Section with Image */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Image */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative rounded-xl overflow-hidden shadow-2xl"
              >
                <div className="aspect-[16/10] relative">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=750&fit=crop&q=80" 
                    alt="Team collaboration meeting" 
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-end p-6 md:p-8">
                    <div className="text-white">
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">Team Collaboration</h3>
                      <p className="text-lg text-white/90">Working together to deliver excellence</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar - Mission, Vision, CTA */}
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
                <h3 className="text-2xl font-bold text-teal-700 mb-4 uppercase tracking-wide">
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
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              COMPANY OVERVIEW
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>
            
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
              <p>
                At GoAhead Consulting we have a decade of experience in the contract resourcing and IT project staffing. Whether the entire project requirements are assigned to us or just a piece of work by a single resource, we will deliver the best match. We want to be a best long term partner for our clients and resources.
              </p>
              <p>
                Our IT resources have both knowledge, experience and the know how to perform tasks assigned in a highly competitive environment. Every individual knows their role and have the means to perform it exceptionally well.
              </p>
              <p>
                Based in the UK, GoAhead Consulting works with clients in UK, EU and in Middle Eastern counties like <strong className="text-gray-900">Saudi Arabia, the United Arab Emirates, and Qatar</strong>. With a deep understanding and an extensive expertise in modern technology, we work to offer resources in all major areas in this massive world of information technology.
              </p>
              <p>
                If you're in need of a specific service relating to Information Technology, click here and get in touch with us! We'd love to work with you to see just how we can help. Throughout our time in business, we've worked with leading businesses and organizations across a wide range of industries and markets, providing us with ample experience to apply our services to nearly any business. In addition, IT systems are no longer considered a luxury - they're imperative to the success of any business or organization. Our expertise lends itself to modern business practices because IT is the way of the future.
              </p>
              <p>
                It's time that we move forward together and ensure that every last business or organization operating within every last industry or market has the proper, innovative, cutting-edge, and highly advanced IT systems that today's technology is capable of offering. And at GoAhead Consulting, we're prepared to lead the way through our extensive expertise and our steadfast dedication towards helping today's businesses and organizations succeed all across the board.
              </p>
              <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-r-lg mt-8">
                <p className="text-gray-900 font-semibold text-lg">
                  We are specialists in finding best quality resources whatever may be the skills, with the shortest deployment time onsite between <strong className="text-teal-700">7 to 10 days</strong> (subject to signing of paperwork and formalities required).
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Two Column Section - We Connect People & Candidate Management */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* We Connect People */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=80" 
                  alt="Global network connection" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-600/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-2">
                    <GlobeAltIcon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                  WE CONNECT PEOPLE
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  GoAhead Consulting connects clients with top talent internationally, prioritizing understanding client organizations, business issues, resources, skills, and interests to ensure the right fit. We provide "second to none" service for both global organizations and small firms, offering advice and support throughout the project lifecycle to improve employee performance, add value, and increase productivity.
                </p>
              </div>
            </motion.div>

            {/* Candidate Management */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop&q=80" 
                  alt="Candidate management" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-600/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-2">
                    <BriefcaseIcon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                  CANDIDATE MANAGEMENT
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  GoAhead Consulting provides candidates with high-level advice, support, ongoing contact, career management, and consultancy. We assist candidates in finding a wide range of roles, from temporary or contract opportunities to permanent positions with leading employers, and offer a comprehensive guide and support to contractors, acting as their umbrella or facilitating permanent employment.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 md:p-12 shadow-lg border border-gray-200"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">PM</span>
                </div>
              </div>
              <div className="flex-1">
                <svg className="w-8 h-8 text-teal-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h3.983v10h-9.984z"/>
                </svg>
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "All SAP resourcing goes to GoAhead Consulting and they are the best and their turnaround time is super fast and we will use them again."
                </p>
                <div className="flex items-center space-x-3">
                  <div>
                    <p className="font-semibold text-gray-900">Project Manager</p>
                    <p className="text-sm text-gray-600">Project Manager, AEC</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default About;

