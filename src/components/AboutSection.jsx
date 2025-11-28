import { motion } from 'framer-motion';

function AboutSection() {
  const columns = [
    {
      text: "We are well known among our clients to fulfil such requests they have been struggling for a while to complete. i.e. fairly new technology or multiple skills merged to one role.",
    },
    {
      text: "Setting a client first approach policy gives our clients confidence that's their interests are kept on top of everything.",
    },
    {
      text: "We have an organisation wide strategy to learn from our successes and simultaneously from each episode of failure.",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f766e 0%, #115e59 50%, #134e4a 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {columns.map((column, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Decorative Line */}
              <div className="absolute top-0 left-0 w-16 h-1 bg-orange-500 mb-6"></div>
              
              {/* Text Content */}
              <p className="text-white text-base lg:text-lg leading-relaxed pt-8">
                {column.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

