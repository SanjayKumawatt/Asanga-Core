import React from 'react';
import { Activity, Scaling, Lock, Zap, MessageSquareText } from 'lucide-react';
import { motion } from 'framer-motion';

const CoreStrengths = () => {
  const strengths = [
    {
      title: "Operational Stability",
      description: "Continuous monitoring and issue prevention to keep your business running smoothly.",
      icon: <Activity className="w-8 h-8 text-emerald-500" />,
      color: "hover:border-emerald-200"
    },
    {
      title: "Scalable Support Models",
      description: "Flexible service plans that expand effortlessly as your business grows.",
      icon: <Scaling className="w-8 h-8 text-blue-500" />,
      color: "hover:border-blue-200"
    },
    {
      title: "Secure Engineering Practices",
      description: " rigorous data protection standards and strict access controls.",
      icon: <Lock className="w-8 h-8 text-indigo-500" />,
      color: "hover:border-indigo-200"
    },
    {
      title: "Performance Optimization",
      description: "Code and database tuning for faster, more efficient applications.",
      icon: <Zap className="w-8 h-8 text-amber-500" />,
      color: "hover:border-amber-200"
    },
    {
      title: "Transparent Communication",
      description: "Clear reporting, detailed documentation, and open channels of contact.",
      icon: <MessageSquareText className="w-8 h-8 text-purple-500" />,
      color: "hover:border-purple-200"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-slate-50 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full"
          >
            Our Core Strengths
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            Designed for <span className="text-blue-600">Reliability</span> and <span className="text-indigo-600">Growth</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            We build our services around the pillars that matter most to enterprise software stability.
          </motion.p>
        </div>

        {/* Grid Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {strengths.map((item, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`bg-white p-8 rounded-2xl shadow-sm border border-slate-100 transition-all duration-300 ${item.color} hover:shadow-lg`}
            >
              <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default CoreStrengths;