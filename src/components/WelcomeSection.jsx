import { useEffect } from 'react';
import { motion } from 'framer-motion';

function WelcomeSection() {
  useEffect(() => {
    // Ensure animations trigger on mount
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 uppercase tracking-tight">
            WELCOME
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 uppercase tracking-wide max-w-5xl mx-auto leading-tight">
            HELPING BUSINESSES UPDATE THEIR IT SYSTEMS THROUGH TOP-NOTCH IT CONSULTING
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-gray-700 leading-relaxed"
          >
            <p className="text-lg lg:text-xl">
              <strong className="text-gray-900 font-semibold">GoAhead Consulting Limited</strong> is a leading provider of modern IT systems and professional monitoring services. We specialize in delivering top-notch consulting, outsourcing, and staffing solutions for all your Information Technology needs.
            </p>
            <p className="text-lg lg:text-xl">
              Our expertise lies in <strong className="text-gray-900 font-semibold">IT consulting and contract IT resourcing services</strong>, helping businesses transform their operations through innovative technology solutions. We understand the complexities of modern business environments and provide tailored services that drive growth and efficiency.
            </p>
            <p className="text-lg lg:text-xl">
              With a strong presence in <strong className="text-gray-900 font-semibold">UK, Europe and Middle Eastern markets</strong> including <strong className="text-gray-900 font-semibold">Saudi Arabia, the United Arab Emirates, and Qatar</strong>, we bring global expertise and local understanding to every project.
            </p>
            <p className="text-lg lg:text-xl">
              Whether you're looking to modernize your IT infrastructure, scale your team with expert consultants, or transform your business processes, we're here to help you go ahead with confidence.
            </p>
            <p className="text-lg lg:text-xl font-semibold text-gray-900 pt-4">
              Let's work together to achieve your business goals.
            </p>
          </motion.div>

          {/* Right Column - Graphical Representation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-50 to-white p-8 border border-gray-200">
              {/* Digital Interface Mockup */}
              <div className="space-y-6">
                {/* Header with Avatar */}
                <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Business Professional</h3>
                    <p className="text-sm text-gray-500">Digital Interface Interaction</p>
                  </div>
                </div>

                {/* Charts and Graphs */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Bar Chart */}
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                    <p className="text-xs font-semibold text-gray-600 mb-3 uppercase">Performance</p>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '85%' }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="h-full bg-teal-500 rounded-full"
                            />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-gray-700">85%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '72%' }}
                              transition={{ duration: 1, delay: 0.7 }}
                              className="h-full bg-orange-500 rounded-full"
                            />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-gray-700">72%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '90%' }}
                              transition={{ duration: 1, delay: 0.9 }}
                              className="h-full bg-teal-400 rounded-full"
                            />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-gray-700">90%</span>
                      </div>
                    </div>
                  </div>

                  {/* Pie Chart / Donut */}
                  <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 flex items-center justify-center">
                    <div className="relative w-20 h-20">
                      <svg className="transform -rotate-90" width="80" height="80" viewBox="0 0 80 80">
                        <circle
                          cx="40"
                          cy="40"
                          r="30"
                          stroke="#e5e7eb"
                          strokeWidth="8"
                          fill="none"
                        />
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="30"
                          stroke="#14b8a6"
                          strokeWidth="8"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 30}`}
                          initial={{ strokeDashoffset: 2 * Math.PI * 30 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 30 * 0.25 }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-teal-600">75%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Line Graph */}
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <p className="text-xs font-semibold text-gray-600 mb-3 uppercase">Growth Trend</p>
                  <div className="h-24 relative">
                    <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
                      <motion.polyline
                        points="0,60 30,50 60,40 90,30 120,25 150,20 180,15 200,10"
                        fill="none"
                        stroke="#14b8a6"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                      />
                      <motion.circle
                        cx="0"
                        cy="60"
                        r="4"
                        fill="#14b8a6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      />
                      <motion.circle
                        cx="200"
                        cy="10"
                        r="4"
                        fill="#f97316"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 2.3 }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg p-3 text-center shadow-md">
                    <p className="text-2xl font-bold text-white mb-1">150+</p>
                    <p className="text-xs text-teal-100">Clients</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-3 text-center shadow-md">
                    <p className="text-2xl font-bold text-white mb-1">10+</p>
                    <p className="text-xs text-orange-100">Years</p>
                  </div>
                  <div className="bg-gradient-to-br from-teal-400 to-teal-500 rounded-lg p-3 text-center shadow-md">
                    <p className="text-2xl font-bold text-white mb-1">1000+</p>
                    <p className="text-xs text-teal-100">Projects</p>
                  </div>
                </div>

                {/* Interactive Elements */}
                <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">System Active</p>
                      <p className="text-xs text-gray-500">All systems operational</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;

