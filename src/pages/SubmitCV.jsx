import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

function SubmitCV() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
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

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'cvFile') {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('CV Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-teal-600 transition">Home</Link>
            <span className="text-gray-400">/</span>
            <Link to="/contact" className="text-gray-600 hover:text-teal-600 transition">Contact</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Submit CV</span>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 shadow-lg border border-gray-200"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
              SUBMIT YOUR CV
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-8"></div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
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

                  {/* IT Work Experience */}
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
                    </div>
                  </div>

                  {/* Non-IT Work Experience */}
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
                    </div>
                  </div>

                  {/* CV Upload */}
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
                <div className="space-y-6">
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

                  {/* IT Work Experience Months */}
                  <div>
                    <label htmlFor="itMonths" className="block text-sm font-semibold text-gray-700 mb-2">
                      IT work experience
                    </label>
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

                  {/* Non-IT Work Experience Months */}
                  <div>
                    <label htmlFor="nonItMonths" className="block text-sm font-semibold text-gray-700 mb-2">
                      Non-IT work experience
                    </label>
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
              </div>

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
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center justify-center space-x-2"
                >
                  <DocumentArrowUpIcon className="w-5 h-5" />
                  <span>SUBMIT CV</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default SubmitCV;

