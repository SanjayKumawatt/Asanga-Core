import React from 'react';
import { Target, Eye, ShieldCheck, UserCheck, Cpu, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

const MissionVisionValues = () => {
  const values = [
    {
      title: "Reliability",
      description: "Consistent and predictable service delivery you can count on.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-400" />
    },
    {
      title: "Accountability",
      description: "Clear ownership of systems and outcomes. We own our work.",
      icon: <UserCheck className="w-8 h-8 text-indigo-400" />
    },
    {
      title: "Quality Engineering",
      description: "Structured, well-documented work that meets high standards.",
      icon: <Cpu className="w-8 h-8 text-cyan-400" />
    },
    {
      title: "Customer Focus",
      description: "A long-term partnership mindset dedicated to your success.",
      icon: <HeartHandshake className="w-8 h-8 text-emerald-400" />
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden text-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* PART 1: Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Target className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed">
              To provide dependable software support and maintenance services that help businesses operate efficiently, securely, and without disruption.
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-500/20 rounded-lg">
                <Eye className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Our Vision</h3>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed">
              To become a trusted technology support partner for organizations that rely on stable, scalable digital systems.
            </p>
          </motion.div>
        </div>

        {/* PART 2: Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((val, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:border-blue-500/50 transition-all duration-300 group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {val.icon}
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">{val.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default MissionVisionValues;