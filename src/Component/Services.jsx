import React from 'react';
import { 
  LifeBuoy, 
  RefreshCw, 
  Activity, 
  Zap, 
  ShieldCheck, 
  BrainCircuit, 
  Check 
} from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Software Support & Maintenance",
      subtitle: "Ensuring Continuous Availability",
      description: "We provide ongoing support to keep your software systems operational, secure, and updated. Our team monitors performance, resolves issues, and applies enhancements.",
      icon: <LifeBuoy className="w-6 h-6 text-white" />,
      color: "bg-blue-500",
      features: [
        "Bug fixing and issue resolution",
        "Application health monitoring",
        "Security patches and updates",
        "Functional improvements",
        "Performance tuning"
      ]
    },
    {
      id: 2,
      title: "Application Maintenance Services (AMS)",
      subtitle: "Complete Lifecycle Management",
      description: "Our AMS offering ensures your applications remain compatible with evolving business and technical requirements through a structured support model.",
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      color: "bg-indigo-500",
      features: [
        "Preventive and corrective maintenance",
        "Code refactoring and optimization",
        "Dependency and framework updates",
        "Root-cause analysis",
        "Continuous improvement cycles"
      ]
    },
    {
      id: 3,
      title: "Production Support Services",
      subtitle: "Reliable Support for Mission-Critical Systems",
      description: "We deliver structured production support to maintain high availability and system reliability. Our framework ensures quick response times.",
      icon: <Activity className="w-6 h-6 text-white" />,
      color: "bg-cyan-500",
      features: [
        "System monitoring and alerting",
        "Incident and escalation management",
        "Performance and uptime tracking",
        "Post-incident analysis"
      ]
    },
    {
      id: 4,
      title: "System Optimization",
      subtitle: "Improving Speed, Efficiency, and Stability",
      description: "We analyze system bottlenecks and optimize application performance to handle higher workloads and user demands efficiently.",
      icon: <Zap className="w-6 h-6 text-white" />,
      color: "bg-amber-500",
      features: [
        "Application response time",
        "Resource utilization",
        "Database performance",
        "API efficiency",
        "System scalability readiness"
      ]
    },
    {
      id: 5,
      title: "Security & Compliance Support",
      subtitle: "Protecting Business Data and Applications",
      description: "We help businesses maintain secure software environments through best-practice security measures and compliance-ready processes.",
      icon: <ShieldCheck className="w-6 h-6 text-white" />,
      color: "bg-emerald-500",
      features: [
        "Access control and role management",
        "Vulnerability assessments",
        "Secure configuration reviews",
        "Data protection practices",
        "Compliance-aligned documentation"
      ]
    },
    {
      id: 6,
      title: "Technology Consulting & Advisory",
      subtitle: "Strategic Guidance for Sustainable Systems",
      description: "We advise organizations on maintaining scalable, resilient, and cost-efficient software architectures without disrupting ongoing operations.",
      icon: <BrainCircuit className="w-6 h-6 text-white" />,
      color: "bg-violet-500",
      features: [
        "System health assessments",
        "Maintenance strategy planning",
        "Technology modernization guidance",
        "Risk and dependency analysis"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-slate-50" id="services">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full"
          >
            Our Services
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            End-to-End Software <br/>
            <span className="text-blue-600">Support & Maintenance</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            Comprehensive solutions designed to keep your digital infrastructure robust, secure, and ready for the future.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Icon Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`${service.color} w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <span className="text-slate-200 text-4xl font-bold opacity-20 group-hover:opacity-40 transition-opacity">
                  0{service.id}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
                {service.subtitle}
              </p>

              {/* Description */}
              <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                {service.description}
              </p>

              {/* Feature List */}
              <div className="pt-6 border-t border-slate-100 mt-auto">
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                      <div className="mt-0.5 min-w-[16px]">
                        <Check className="w-4 h-4 text-blue-500" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;