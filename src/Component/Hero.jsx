import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Animation variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };


  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div id='hero' className="relative w-full min-h-screen overflow-hidden flex items-center justify-center pt-20">

      {/* 1. Dynamic Background Layer */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, hsl(229, 100%, 67.5%) 0%, hsl(235, 90%, 55%) 50%, hsl(240, 80%, 45%) 100%)'
        }}
      >
        {/* Abstract "Globe" Wireframe Effect (CSS/SVG) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="0.2" fill="none" />
            <ellipse cx="50" cy="50" rx="45" ry="20" stroke="white" strokeWidth="0.2" fill="none" className="opacity-50" />
            <ellipse cx="50" cy="50" rx="45" ry="20" stroke="white" strokeWidth="0.2" fill="none" transform="rotate(45 50 50)" className="opacity-50" />
            <ellipse cx="50" cy="50" rx="45" ry="20" stroke="white" strokeWidth="0.2" fill="none" transform="rotate(90 50 50)" className="opacity-50" />
            <ellipse cx="50" cy="50" rx="45" ry="20" stroke="white" strokeWidth="0.2" fill="none" transform="rotate(135 50 50)" className="opacity-50" />
          </svg>
        </div>

        {/* Floating Particles/Stars */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
      </div>

      {/* 2. Content Layer */}
      <motion.div
        className="relative z-10 container mx-auto px-4 text-center max-w-5xl flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >

        {/* Top Pill / Tagline */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white/90 text-sm font-medium mb-8"
        >
          <ShieldCheck size={16} className="text-blue-200" />
          <span>Professional Software Support</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-6 drop-shadow-lg"
        >
          Keeping Your Software <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 to-indigo-200">
            Running. Secure. Scalable.
          </span>
        </motion.h1>

        {/* Subtext Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-blue-100/90 max-w-3xl mb-10 leading-relaxed font-light"
        >
          <span className="font-semibold text-white">ASANGA CORE PRIVATE LIMITED</span> provides professional software support and maintenance services to businesses that depend on stable, high-performance digital systems. We help organizations reduce downtime, improve system efficiency, and extend the life of their software investments.
        </motion.p>

        {/* Buttons Group */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Primary Button */}
          <Link
            onClick={() => scrollToSection("services")}

            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-blue-900/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            Explore Services
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Secondary Button (Glassmorphism) */}
          <Link
            onClick={() => scrollToSection("contact")}

            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300"
          >
            <Globe size={20} />
            Contact Us
          </Link>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Hero;