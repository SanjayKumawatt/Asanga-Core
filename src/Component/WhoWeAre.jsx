import React from 'react';
import { CheckCircle2, Users, Layers, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const WhoWeAre = () => {

   const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

  
  const features = [
    {
      title: "Experienced support engineers",
      icon: <Users className="text-blue-600" size={24} />,
      description: "Expert teams dedicated to resolving complex technical issues."
    },
    {
      title: "Structured service delivery",
      icon: <Layers className="text-indigo-600" size={24} />,
      description: "Organized workflows ensuring predictable and reliable results."
    },
    {
      title: "Long-term maintenance focus",
      icon: <Clock className="text-blue-600" size={24} />,
      description: "Building sustainable systems meant to last for years."
    },
    {
      title: "Business-aligned decisions",
      icon: <TrendingUp className="text-indigo-600" size={24} />,
      description: "Technology choices that directly support your growth goals."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-100/30 -skew-x-12 translate-x-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Left Side: Text Content */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 font-semibold rounded-full text-sm mb-6">
              Who We Are
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Your Long-Term <br />
              <span className="text-blue-600">Technology Support Partner</span>
            </h2>

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              <span className="font-bold text-slate-800">ASANGA CORE PRIVATE LIMITED</span> is a technology services company specializing in ongoing software support, application maintenance, and system optimization.
            </p>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We work closely with businesses to ensure their applications remain secure, stable, and ready for growth. We don't just fix bugs; we build resilience.
            </p>

            <Link onClick={() => scrollToSection("about")}
              className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              Learn more about our vision &rarr;
            </Link>
          </motion.div>

          {/* Right Side: Feature Grid */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;