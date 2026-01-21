import React, { useState } from 'react';
import { MapPin, Mail, Send, CheckCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  // State to handle submission status
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate Form Submission logic here
    console.log('Form submitted:', formData);
    
    // Show success state
    setIsSubmitted(true);
    
    // Optional: Reset form data
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="contact">
      {/* Background Decorator */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 skew-y-3 origin-top-left -z-10"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Side: Contact Info */}
          <motion.div 
            className="w-full lg:w-5/12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase mb-2 block">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Let’s Keep Your Software <br />
              <span className="text-indigo-600">Running Smoothly</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              Have a system that needs reliable support? Talk to our team today. We are ready to optimize your operations.
            </p>

            <div className="space-y-8">
              {/* Address Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Company Address</h4>
                  <p className="text-slate-600 leading-relaxed">
                    ASANGA CORE PRIVATE LIMITED<br />
                    43, Residency Rd, Ashok Nagar,<br />
                    Shanthala Nagar, Museum Road,<br />
                    Bangalore North, Karnataka, India – 560025
                  </p>
                </div>
              </div>

              {/* Email Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center shrink-0 text-indigo-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Email Us</h4>
                  <a href="mailto:support@asangacore.in" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    support@asangacore.in
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form Area */}
          <div className="w-full lg:w-7/12">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100 min-h-[500px] flex flex-col justify-center">
              
              {/* AnimatePresence allows smooth transition between Form and Success Message */}
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  // STATE 1: THE FORM
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold text-slate-800 mb-6">Send us a message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Full Name</label>
                          <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            placeholder="John Doe"
                            required
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                            onChange={handleChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-semibold text-slate-700">Email Address</label>
                          <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            placeholder="john@company.com"
                            required
                            className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Company Name</label>
                        <input 
                          type="text" 
                          name="company"
                          value={formData.company}
                          placeholder="Your Company Name"
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Message</label>
                        <textarea 
                          name="message"
                          value={formData.message}
                          rows="4"
                          placeholder="How can we help you?"
                          required
                          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all outline-none resize-none"
                          onChange={handleChange}
                        ></textarea>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                      >
                        <Send size={20} />
                        Send Message
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  // STATE 2: SUCCESS MESSAGE
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-8"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-500 text-lg mb-8 max-w-md mx-auto">
                      Thank you for contacting ASANGA CORE. We have received your query and will get back to you shortly.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                    >
                      <ArrowLeft size={18} />
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;