import React from 'react';
import { Rocket, Building2, Globe, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const EnterpriseSolutions = () => {
  const solutions = [
    {
      title: "Startups",
      focus: "Scaling their platforms",
      description: "Agile support for rapid growth phases, ensuring your tech stack can handle increasing user loads without breaking.",
      icon: <Rocket className="w-8 h-8 text-white" />,
      color: "bg-gradient-to-br from-orange-400 to-red-500",
      shadow: "shadow-orange-200"
    },
    {
      title: "SMEs",
      focus: "Relying on stable software",
      description: "Cost-effective, reliable maintenance to ensure day-to-day business operations run smoothly and securely.",
      icon: <Building2 className="w-8 h-8 text-white" />,
      color: "bg-gradient-to-br from-blue-400 to-blue-600",
      shadow: "shadow-blue-200"
    },
    {
      title: "Enterprises",
      focus: "Managing legacy & modern systems",
      description: "Comprehensive lifecycle management for complex architectures, hybrid environments, and large-scale migrations.",
      icon: <Globe className="w-8 h-8 text-white" />,
      color: "bg-gradient-to-br from-indigo-500 to-purple-600",
      shadow: "shadow-indigo-200"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id='enterprises'>
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 translate-x-32 z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block"
            >
              Enterprise Solutions
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight"
            >
              Supporting Growing and <br />
              <span className="text-indigo-600">Established Businesses</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 max-w-md text-lg"
          >
            Our services adapt to different operational sizes and complexity levels, from first launch to global scale.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {solutions.map((item, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Icon */}
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${item.shadow} group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>

              {/* Title Group */}
              <h3 className="text-2xl font-bold text-slate-900 mb-1">
                {item.title}
              </h3>
              <div className="inline-block mb-4">
                <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2 py-1 rounded-md">
                  {item.focus}
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-500 leading-relaxed mb-6">
                {item.description}
              </p>

              
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-slate-900 rounded-2xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden relative"
        >
           {/* Abstract Circle Decoration */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-2">Ready to stabilize your infrastructure?</h3>
            <p className="text-slate-400">Let's discuss how our services can adapt to your specific complexity level.</p>
          </div>
          
        </motion.div>

      </div>
    </section>
  );
};

export default EnterpriseSolutions;