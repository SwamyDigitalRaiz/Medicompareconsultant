import { motion } from 'framer-motion';
import { 
  HandThumbUpIcon,
  TagIcon,
  PaperAirplaneIcon,
  ChartBarIcon,
  UserGroupIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

function CoreValuesSection() {
  const values = [
    {
      icon: HandThumbUpIcon,
      title: 'HIGH QUALITY SERVICE',
      description: 'The quality of resources deployed to the projects is definitely best in the class and those are handpicked by our experienced team.',
    },
    {
      icon: TagIcon,
      title: 'COMPETITIVE PRICE GUARANTEE',
      description: 'Our price is very competitive comparing with the quality level we deliver. We are able to price competitive as we have managed to minimize waste in the process.',
    },
    {
      icon: PaperAirplaneIcon,
      title: 'FASTEST TURNAROUND',
      description: 'We always are the preferred vendors when the resourcing needs to be almost immediate. Over the years we have mastered in deploying resources in days\' notice.',
    },
    {
      icon: ChartBarIcon,
      title: 'CHALLENGING TASK',
      description: 'We are well known among our clients to fulfil such requests they have been struggling for a while to complete. i.e. fairly new technology or multiple skills merged to one role.',
    },
    {
      icon: UserGroupIcon,
      title: 'CLIENT FIRST APPROACH',
      description: 'Setting a client first approach policy gives our clients confidence that\'s their interests are kept on top of everything.',
    },
    {
      icon: AcademicCapIcon,
      title: 'CONTINUOUS IMPROVEMENTS',
      description: 'We have an organisation wide strategy to learn from our successes and simultaneously from each episode of failure.',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f766e 0%, #115e59 50%, #134e4a 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 uppercase tracking-tight">
            OUR CORE VALUES
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        </motion.div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white/10 backdrop-blur-sm rounded-xl p-6 lg:p-8 border border-white/20 hover:bg-white/20 hover:border-orange-400/50 transition-all duration-300 h-full flex flex-col"
              >
                {/* Icon */}
                <div className="inline-flex p-4 rounded-xl bg-orange-500/20 group-hover:bg-orange-500 transition-all duration-300 mb-5 group-hover:scale-110">
                  <IconComponent className="w-7 h-7 text-orange-400 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-lg lg:text-xl font-bold text-white mb-4 uppercase tracking-wide">
                  {value.title}
                </h3>
                <p className="text-teal-100 text-sm lg:text-base leading-relaxed flex-grow">
                  {value.description}
                </p>

                {/* Hover Effect Glow */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/10 group-hover:to-transparent transition-all duration-300 pointer-events-none"></div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default CoreValuesSection;

