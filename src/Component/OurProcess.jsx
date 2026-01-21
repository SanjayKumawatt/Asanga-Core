import React from 'react';
import { ClipboardList, Map, UserPlus, Activity, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const OurProcess = () => {
  const steps = [
    {
      id: 1,
      title: "Requirement Assessment",
      description: "We understand your systems, business processes, and support expectations.",
      icon: <ClipboardList className="w-6 h-6 text-white" />
    },
    {
      id: 2,
      title: "Support Planning",
      description: "We define service scope, response timelines, and maintenance workflows.",
      icon: <Map className="w-6 h-6 text-white" />
    },
    {
      id: 3,
      title: "Onboarding & Transfer",
      description: "Complete system documentation, access setup, and knowledge transfer.",
      icon: <UserPlus className="w-6 h-6 text-white" />
    },
    {
      id: 4,
      title: "Active Support",
      description: "Continuous issue resolution, real-time monitoring, and system updates.",
      icon: <Activity className="w-6 h-6 text-white" />
    },
    {
      id: 5,
      title: "Review & Optimization",
      description: "Regular performance reviews and strategic enhancement planning.",
      icon: <TrendingUp className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id='process'>
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-4"
          >
            Our Process
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            How We <span className="text-indigo-600">Work</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500"
          >
            A Structured and Proven Support Methodology designed for transparency and results.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-1 bg-slate-100 -z-10">
            <div className="h-full w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-slate-100 opacity-20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step Number Circle */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                  
                  {/* Small Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-indigo-100 flex items-center justify-center text-sm font-bold text-indigo-600 shadow-sm">
                    {step.id}
                  </div>
                </div>

                {/* Mobile Connector Line (Vertical) */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute top-16 bottom-[-2rem] left-1/2 w-0.5 bg-slate-200 -translate-x-1/2 -z-10"></div>
                )}

                {/* Content */}
                <h3 className="text-lg font-bold text-slate-900 mb-3 px-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed px-1">
                  {step.description}
                </p>

                {/* Arrow for visual flow (Desktop only, except last item) */}
                {index !== steps.length - 1 && (
                  <div className="hidden md:block absolute top-6 -right-[50%] w-full flex justify-center pointer-events-none opacity-0 lg:opacity-100">
                    <ArrowRight className="text-slate-200 w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default OurProcess;