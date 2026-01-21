import React, { useEffect } from 'react';
import { ScrollText, Gavel, AlertCircle, Scale } from 'lucide-react';

const TermsOfService = () => {
  
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Header Section */}
        <div className="bg-white rounded-t-2xl p-8 md:p-12 border-b border-slate-100 shadow-sm relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <ScrollText className="text-indigo-600 w-6 h-6" />
              <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase">Legal Agreement</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Terms of Service
            </h1>
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <span>Last Updated: 2026</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-b-2xl p-8 md:p-12 shadow-sm space-y-12 text-slate-700 leading-relaxed">
          
          {/* Introduction */}
          <div>
            <p className="text-lg mb-4">
              These Terms of Service (“Terms”) govern your access to and use of the website and services provided by <strong className="text-slate-900">ASANGA CORE PRIVATE LIMITED</strong> (“Company”, “we”, “our”, “us”).
            </p>
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
              <p className="text-indigo-900 font-medium">
                By accessing our website or using our services, you agree to these Terms. Please read them carefully.
              </p>
            </div>
          </div>

          {/* 1. Use of Website */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
              Use of Website
            </h2>
            <p className="mb-3">
              You agree to use this website only for lawful purposes and in a manner that does not violate any applicable laws or regulations.
            </p>
            <p className="text-red-500 font-medium flex items-center gap-2 text-sm">
              <AlertCircle size={16} />
              Unauthorized use, data scraping, or attempts to disrupt website functionality are strictly prohibited.
            </p>
          </section>

          {/* 2. Services */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
              Services
            </h2>
            <p className="mb-2">
              ASANGA CORE PRIVATE LIMITED provides software support, maintenance, and related technology services.
            </p>
            <ul className="list-disc pl-12 space-y-2 marker:text-indigo-500">
              <li>All service engagements are subject to separate written agreements defining scope, timelines, and commercial terms.</li>
              <li>Website content does not constitute a binding service offer.</li>
            </ul>
          </section>

          {/* 3. Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
              Intellectual Property
            </h2>
            <p className="mb-3">
              All content on this website, including text, graphics, logos, and design elements, is the property of ASANGA CORE PRIVATE LIMITED unless otherwise stated.
            </p>
            <p className="italic text-slate-500 border-l-2 border-slate-200 pl-4">
              You may not reproduce, distribute, or use website content without prior written permission.
            </p>
          </section>

          {/* 4. Confidentiality */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
              Confidentiality
            </h2>
            <p>
              Any non-public information shared during inquiries or service discussions will be treated as confidential and used only for evaluation and service delivery purposes.
            </p>
          </section>

          {/* 5. Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
              Limitation of Liability
            </h2>
            <p className="mb-3">
              To the maximum extent permitted by law, ASANGA CORE PRIVATE LIMITED shall not be liable for:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {['Indirect or consequential damages', 'Loss of data, revenue, or business opportunities', 'Service interruptions beyond our control'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 bg-slate-50 p-3 rounded-lg text-sm font-medium">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-500">Use of the website is at your own risk.</p>
          </section>

          {/* 6. Third-Party Links */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
              Third-Party Links
            </h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for their content, policies, or practices.
            </p>
          </section>

          {/* 7. Termination */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
              Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate access to the website for violations of these Terms or applicable laws.
            </p>
          </section>

          {/* 8. Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">8</span>
              Governing Law
            </h2>
            <div className="flex items-start gap-3">
              <Gavel className="text-slate-400 w-6 h-6 mt-1 shrink-0" />
              <p>
                These Terms are governed by the laws of <strong className="text-slate-900">India</strong>. Any disputes shall be subject to the jurisdiction of courts in <strong className="text-slate-900">Karnataka, India</strong>.
              </p>
            </div>
          </section>

          {/* 9. Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <span className="bg-slate-100 text-slate-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">9</span>
              Changes to Terms
            </h2>
            <p>
              We may modify these Terms at any time. Updated versions will be posted on this page.
            </p>
          </section>

          <hr className="border-slate-100" />

          {/* 10. Contact Information */}
          <section className="bg-indigo-900 text-indigo-100 p-8 rounded-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            
            <h2 className="text-2xl font-bold text-white mb-6 relative z-10">10. Contact Information</h2>
            <p className="mb-4 text-indigo-200 relative z-10">For questions regarding these Terms:</p>
            
            <address className="not-italic space-y-2 text-indigo-50 relative z-10 border-l-4 border-indigo-500 pl-4">
              <strong className="block text-lg font-semibold text-white mb-1">ASANGA CORE PRIVATE LIMITED</strong>
              <p>43, Residency Rd, Ashok Nagar, Shanthala Nagar,</p>
              <p>Museum Road, Bangalore North,</p>
              <p>Karnataka, India – 560025</p>
            </address>
          </section>

        </div>
      </div>
    </div>
  );
};

export default TermsOfService;