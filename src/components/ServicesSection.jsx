import { motion } from 'framer-motion';
import { 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon, 
  UserGroupIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

function ServicesSection() {
  const services = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'IT CONSULTING',
      description: 'At GoAhead Consulting, we offer more than just consulting services. In fact, we act as an extension of your organization, providing you a trusting partner to handle all of your IT needs. So, if you\'re looking to modernize your IT infrastructure, manage your day to day systems, or design a brand new network, you can count on us to stand by your side every step of the way.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Cog6ToothIcon,
      title: 'IT OUTSOURCING',
      description: 'We often work with clients as outsourced specialists who are better equipped to handle the day to day IT monitoring and maintenance tasks than your in-house team. We typically offer two different models for our outsourcing services, one where our specialists come to you and another where our specialists work remotely to meet your needs.',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: UserGroupIcon,
      title: 'IT STAFFING',
      description: 'GoAhead Consulting understands the level of talent and skills required to serve in an IT project in today\'s business world where the technology changes often. With that said, we work with clients to attract high-level talent and place them into your business or organization as high-calibre IT professionals. In addition, we also work to provide our clients with IT staff for individual projects, or short-term consultants.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 uppercase tracking-tight">
            SERVICES
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-orange-200"
              >
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                  {service.description}
                </p>

                {/* CTA */}
                <button className="inline-flex items-center space-x-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors group-hover:translate-x-2 duration-300">
                  <span className="uppercase text-sm tracking-wide">READ MORE</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </button>

                {/* Decorative Element */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-5 rounded-full -mr-16 -mt-16 group-hover:opacity-10 transition-opacity duration-300`}></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

