import { motion } from 'framer-motion';
import { DocumentArrowUpIcon } from '@heroicons/react/24/outline';

function CVSubmissionSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex p-4 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 mb-6 shadow-lg"
          >
            <DocumentArrowUpIcon className="w-10 h-10 text-white" />
          </motion.div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
            LOOKING FOR A JOB?
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-teal-600 mb-6 uppercase">
            SEND US YOUR CV
          </h3>

          {/* Description */}
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            If you want to submit your CV for any suitable opportunity, please submit your CV here.
          </p>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
          >
            <span>SEND CV</span>
            <DocumentArrowUpIcon className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default CVSubmissionSection;

