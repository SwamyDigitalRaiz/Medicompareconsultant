import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  DocumentArrowUpIcon
} from '@heroicons/react/24/outline';
import { Link, useSearchParams } from 'react-router-dom';

function Contact() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('UK');
  const [formType, setFormType] = useState('message'); // 'message', 'vacancy', 'cv'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    companyName: '',
    jobTitle: '',
    vacancyDescription: '',
    birthDate: '',
    region: '',
    highestQualification: '',
    qualificationTitle: '',
    skillSets: '',
    countryFrom: '',
    countryTo: '',
    itYears: '',
    itMonths: '',
    nonItYears: '',
    nonItMonths: '',
    cvFile: null
  });

  useEffect(() => {
    const action = searchParams.get('action');
    if (action === 'vacancy') {
      setFormType('vacancy');
    } else if (action === 'cv') {
      setFormType('cv');
    } else {
      setFormType('message');
    }
  }, [searchParams]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'cvFile') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFormTypeChange = (type) => {
    setFormType(type);
    setSearchParams({ action: type });
    // Scroll to form
    setTimeout(() => {
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formType, formData);
  };

  const officeInfo = {
    UK: {
      address: '142 Lodge Road, Southampton, SO14 6QR, United Kingdom',
      phone: '+44 203 004 9717',
      fax: '+44 203 137 2218',
      email: 'info@goaheadconsulting.co.uk'
    },
    UAE: {
      address: 'UAE Office Address',
      phone: '+971 XXX XXX XXXX',
      fax: '+971 XXX XXX XXXX',
      email: 'info@goaheadconsulting.co.uk'
    },
    India: {
      address: 'India Office Address',
      phone: '+91 XXX XXX XXXX',
      fax: '+91 XXX XXX XXXX',
      email: 'info@goaheadconsulting.co.uk'
    }
  };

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
            <span className="text-gray-900 font-medium">Contact Us</span>
          </div>
        </div>
      </div>

      {/* Location Tabs */}
      <section className="py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4">
            {['UK', 'UAE', 'India'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-orange-500 text-white'
                    : 'bg-teal-600 text-white hover:bg-teal-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Top Section - Map and Office Info */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left - Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop&q=80" 
                alt="Business document signing" 
                className="w-full h-64 object-cover"
              />
            </motion.div>

            {/* Middle - Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-xl overflow-hidden shadow-xl"
            >
              <div className="w-full h-64">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(officeInfo[activeTab].address)}&output=embed`}
                  title="Go Ahead Consulting Location"
                  className="w-full h-full"
                ></iframe>
              </div>
            </motion.div>

            {/* Right - Office Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative rounded-xl overflow-hidden shadow-xl"
            >
              <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 p-6">
                <div className="absolute inset-0 opacity-20">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80" 
                    alt="Office building" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative z-10 text-white">
                  <h3 className="text-2xl font-bold mb-4 uppercase">{activeTab} OFFICE</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-2">
                      <MapPinIcon className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                      <span>{officeInfo[activeTab].address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <PhoneIcon className="w-5 h-5 text-teal-400 flex-shrink-0" />
                      <span>{officeInfo[activeTab].phone}</span>
                    </div>
                    {officeInfo[activeTab].fax && (
                      <div className="flex items-center space-x-2">
                        <PhoneIcon className="w-5 h-5 text-teal-400 flex-shrink-0" />
                        <span>FAX {officeInfo[activeTab].fax}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      <EnvelopeIcon className="w-5 h-5 text-teal-400 flex-shrink-0" />
                      <span>{officeInfo[activeTab].email}</span>
                    </div>
                  </div>
                  <div className="flex space-x-3 mt-4">
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-teal-400 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-teal-400 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three Action Cards */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Submit Vacancy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                SUBMIT VACANCY
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Please let us know if you have a vacancy by completing the form below. We will get in touch with you shortly.
              </p>
              <button
                onClick={() => handleFormTypeChange('vacancy')}
                className="inline-flex items-center justify-center w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                <span>SUBMIT VACANCY</span>
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </motion.div>

            {/* Looking for a Job */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                LOOKING FOR A JOB?
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                If you want to submit your CV for any suitable opportunity, please forward us your details and we will reply at the earliest opportunity.
              </p>
              <button
                onClick={() => handleFormTypeChange('cv')}
                className="inline-flex items-center justify-center w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                <span>SEND CV</span>
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </motion.div>

            {/* Join Our Team */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-200"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                JOIN OUR TEAM
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Come and work somewhere that gives you the tools you need to succeed.
              </p>
              <button
                onClick={() => handleFormTypeChange('cv')}
                className="inline-flex items-center justify-center w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
              >
                <span>SEND CV</span>
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 shadow-lg border border-gray-200"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              {formType === 'vacancy' ? 'SUBMIT VACANCY' : formType === 'cv' ? 'SUBMIT YOUR CV' : 'SEND A MESSAGE'}
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {formType === 'message' && (
                <>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                        First name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        E-mail <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="6"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    ></textarea>
                  </div>
                </>
              )}

              {formType === 'vacancy' && (
                <>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="jobTitle" className="block text-sm font-semibold text-gray-700 mb-2">
                        Job Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="jobTitle"
                        name="jobTitle"
                        required
                        value={formData.jobTitle}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                        First name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        E-mail <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="vacancyDescription" className="block text-sm font-semibold text-gray-700 mb-2">
                      Vacancy Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="vacancyDescription"
                      name="vacancyDescription"
                      required
                      rows="6"
                      value={formData.vacancyDescription}
                      onChange={handleInputChange}
                      placeholder="Please describe the vacancy, required skills, experience, and any other relevant details..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    ></textarea>
                  </div>
                </>
              )}

              {formType === 'cv' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                        First name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                        Last name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        E-mail <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="birthDate" className="block text-sm font-semibold text-gray-700 mb-2">
                        Birth date (dd/mm/yyyy) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="birthDate"
                        name="birthDate"
                        placeholder="dd/mm/yyyy"
                        required
                        value={formData.birthDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="region" className="block text-sm font-semibold text-gray-700 mb-2">
                        Select a region <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="region"
                        name="region"
                        required
                        value={formData.region}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select region</option>
                        <option value="UK">UK</option>
                        <option value="UAE">UAE</option>
                        <option value="India">India</option>
                        <option value="Europe">Europe</option>
                        <option value="Middle East">Middle East</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Total IT work experience
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="itYears" className="block text-xs text-gray-600 mb-1">
                            Year(s) <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="itYears"
                            name="itYears"
                            required
                            value={formData.itYears}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          >
                            <option value="">Years</option>
                            {Array.from({ length: 30 }, (_, i) => (
                              <option key={i} value={i}>{i}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="itMonths" className="block text-xs text-gray-600 mb-1">
                            Month(s) <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="itMonths"
                            name="itMonths"
                            required
                            value={formData.itMonths}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          >
                            <option value="">Months</option>
                            {Array.from({ length: 12 }, (_, i) => (
                              <option key={i} value={i}>{i}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Total Non-IT work experience
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="nonItYears" className="block text-xs text-gray-600 mb-1">
                            Year(s) <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="nonItYears"
                            name="nonItYears"
                            required
                            value={formData.nonItYears}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          >
                            <option value="">Years</option>
                            {Array.from({ length: 30 }, (_, i) => (
                              <option key={i} value={i}>{i}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="nonItMonths" className="block text-xs text-gray-600 mb-1">
                            Month(s) <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="nonItMonths"
                            name="nonItMonths"
                            required
                            value={formData.nonItMonths}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          >
                            <option value="">Months</option>
                            {Array.from({ length: 12 }, (_, i) => (
                              <option key={i} value={i}>{i}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="cvFile" className="block text-sm font-semibold text-gray-700 mb-2">
                        Upload your CV <span className="text-red-500">*</span>
                      </label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="file"
                          id="cvFile"
                          name="cvFile"
                          required
                          accept=".pdf,.doc,.docx,.html"
                          onChange={handleInputChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="cvFile"
                          className="px-4 py-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          Choose file
                        </label>
                        <span className="text-sm text-gray-500">
                          {formData.cvFile ? formData.cvFile.name : 'No file chosen'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Accepted file formats: pdf, doc, docx, html
                      </p>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="highestQualification" className="block text-sm font-semibold text-gray-700 mb-2">
                        Highest Educational Qualification <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="highestQualification"
                        name="highestQualification"
                        required
                        value={formData.highestQualification}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select qualification</option>
                        <option value="High School">High School</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="PhD">PhD</option>
                        <option value="Professional Certification">Professional Certification</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="qualificationTitle" className="block text-sm font-semibold text-gray-700 mb-2">
                        Qualification Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="qualificationTitle"
                        name="qualificationTitle"
                        required
                        value={formData.qualificationTitle}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="skillSets" className="block text-sm font-semibold text-gray-700 mb-2">
                        Skill Sets <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="skillSets"
                        name="skillSets"
                        required
                        rows="4"
                        value={formData.skillSets}
                        onChange={handleInputChange}
                        placeholder="List your key skills..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      ></textarea>
                    </div>
                    <div>
                      <label htmlFor="countryFrom" className="block text-sm font-semibold text-gray-700 mb-2">
                        Country Applying from <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="countryFrom"
                        name="countryFrom"
                        required
                        value={formData.countryFrom}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select country</option>
                        <option value="UK">United Kingdom</option>
                        <option value="USA">United States</option>
                        <option value="India">India</option>
                        <option value="UAE">United Arab Emirates</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="countryTo" className="block text-sm font-semibold text-gray-700 mb-2">
                        Country Applying to Work <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="countryTo"
                        name="countryTo"
                        required
                        value={formData.countryTo}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      >
                        <option value="">Select country</option>
                        <option value="UK">United Kingdom</option>
                        <option value="USA">United States</option>
                        <option value="India">India</option>
                        <option value="UAE">United Arab Emirates</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* reCAPTCHA */}
              <div className="flex items-start space-x-2 pt-4">
                <input
                  type="checkbox"
                  id="recaptcha"
                  required
                  className="mt-1 w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                />
                <label htmlFor="recaptcha" className="text-sm text-gray-600">
                  I'm not a robot
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full ${
                  formType === 'cv' ? 'bg-teal-600 hover:bg-teal-700' : 'bg-orange-500 hover:bg-orange-600'
                } text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2`}
              >
                {formType === 'cv' && <DocumentArrowUpIcon className="w-5 h-5" />}
                <span>{formType === 'vacancy' ? 'SUBMIT VACANCY' : formType === 'cv' ? 'SUBMIT CV' : 'SUBMIT'}</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

