import React from 'react';
import { Activity, Server, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id='about' className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: Content */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-blue-600"></span>
              <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                About Asanga Core Private Limited
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Supporting Software That <br />
              <span className="text-indigo-600">Powers Business</span>
            </h2>

            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                <strong className="text-slate-800">ASANGA CORE PRIVATE LIMITED</strong> helps organizations maintain and enhance their software systems through structured support and maintenance services. We focus on reliability, security, and continuous improvement to ensure business applications remain dependable over time.
              </p>
              <p>
                Our approach combines technical expertise with operational discipline, allowing clients to focus on growth while we handle system stability.
              </p>
            </div>

            {/* Quick stats / pills */}
            <div className="mt-8 flex flex-wrap gap-4">
              {['Reliability', 'Security', 'Continuous Improvement'].map((item) => (
                <span key={item} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium border border-slate-200">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Abstract Tech Illustration (CSS Only) */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-full max-w-md bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-xl">
              {/* Decorative Header of the Card */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-xs text-slate-400 font-mono">system_status.log</div>
              </div>

              {/* Pseudo-Dashboard Content */}
              <div className="space-y-4">
                {/* Item 1 */}
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-md">
                      <Server size={18} className="text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Server Uptime</div>
                      <div className="text-xs text-slate-500">Last 30 Days</div>
                    </div>
                  </div>
                  <div className="text-green-600 font-bold text-sm">99.99%</div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-md">
                      <Shield size={18} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Security Checks</div>
                      <div className="text-xs text-slate-500">Automated Scanning</div>
                    </div>
                  </div>
                  <div className="text-blue-600 font-bold text-sm">Active</div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2 rounded-md">
                      <Activity size={18} className="text-indigo-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">System Performance</div>
                      <div className="text-xs text-slate-500">Real-time optimization</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-indigo-600 font-bold text-sm">
                    <CheckCircle size={14} /> Optimized
                  </div>
                </div>
              </div>
              
              {/* Floating Element behind */}
              <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-dashed border-slate-200 rounded-2xl"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;