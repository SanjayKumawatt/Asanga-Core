import React, { useEffect } from 'react';
import { Shield, Lock, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Header Section */}
        <div className="bg-white rounded-t-2xl p-8 md:p-12 border-b border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="text-blue-600 w-6 h-6" />
            <span className="text-blue-600 font-bold tracking-wider text-sm uppercase">Legal Document</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
            Privacy Policy
          </h1>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <FileText size={16} />
            <span>Last Updated: 2026</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-b-2xl p-8 md:p-12 shadow-sm space-y-10 text-slate-700 leading-relaxed">
          
          {/* Introduction */}
          <p className="text-lg">
            <strong className="text-slate-900">ASANGA CORE PRIVATE LIMITED</strong> (“we”, “our”, “us”) respects your privacy and is committed to protecting the personal information you share with us through our website and services. This Privacy Policy explains how we collect, use, store, and protect your information when you interact with our website or contact us for services.
          </p>

          <hr className="border-slate-100" />

          {/* 1. Information We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
            <p className="mb-4">We may collect the following types of information:</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  a) Personal Information
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Company name</li>
                  <li>Contact details</li>
                  <li>Any information you provide through contact forms or direct communication</li>
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  b) Technical Information
                </h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>IP address</li>
                  <li>Browser type</li>
                  <li>Device information</li>
                  <li>Pages visited and interaction data</li>
                </ul>
                <p className="text-xs text-slate-500 mt-3 italic">
                  Collected to improve website functionality, security, and user experience.
                </p>
              </div>
            </div>
          </section>

          {/* 2. How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use collected information to:</p>
            <ul className="space-y-2 list-disc pl-5 marker:text-blue-500">
              <li>Respond to inquiries and service requests</li>
              <li>Communicate about our services</li>
              <li>Improve website performance and content</li>
              <li>Maintain security and prevent unauthorized access</li>
              <li>Comply with legal and regulatory requirements</li>
            </ul>
            <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm font-medium border border-blue-100 inline-block">
              We do not sell, rent, or trade your personal information to third parties.
            </div>
          </section>

          {/* 3. Data Storage and Security */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Data Storage and Security</h2>
            <p className="mb-4">
              We implement reasonable technical and organizational measures to protect your information from unauthorized access, loss, misuse, or disclosure.
            </p>
            <div className="flex items-start gap-3 text-slate-600 bg-slate-50 p-4 rounded-lg">
              <Lock className="w-5 h-5 text-indigo-500 mt-1 shrink-0" />
              <p className="text-sm">
                Access to personal data is restricted to authorized personnel only and handled in accordance with internal security practices.
              </p>
            </div>
          </section>

          {/* 4. Data Sharing */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Data Sharing</h2>
            <p className="mb-2">We may share information only when:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Required by law or legal process</li>
              <li>Necessary to protect our rights or prevent fraud</li>
              <li>Engaging trusted service providers under confidentiality obligations</li>
            </ul>
            <p className="text-sm text-slate-500">
              All third parties are required to handle data securely and only for intended purposes.
            </p>
          </section>

          {/* 5. Cookies */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Cookies and Tracking Technologies</h2>
            <p className="mb-2">Our website may use cookies or similar technologies to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Enhance user experience</li>
              <li>Analyze website traffic</li>
              <li>Improve functionality</li>
            </ul>
            <p>You may disable cookies through your browser settings if preferred.</p>
          </section>

          {/* 6. Data Retention */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Data Retention</h2>
            <p>
              We retain personal information only as long as necessary to fulfill the purposes outlined in this policy or as required by applicable laws.
            </p>
          </section>

          {/* 7. Your Rights */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Your Rights</h2>
            <p className="mb-2">You have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Request access to your personal information</li>
              <li>Request correction or deletion of your data</li>
              <li>Withdraw consent where applicable</li>
            </ul>
            <p>Requests can be made by contacting us using the details below.</p>
          </section>

          {/* 8. Changes to This Policy */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>
          </section>

          {/* 9. Contact Information */}
          <section className="bg-slate-900 text-slate-300 p-8 rounded-2xl mt-8">
            <h2 className="text-2xl font-bold text-white mb-6">9. Contact Information</h2>
            <p className="mb-4">For privacy-related inquiries, contact:</p>
            
            <address className="not-italic space-y-2 text-slate-400">
              <strong className="text-white block text-lg">ASANGA CORE PRIVATE LIMITED</strong>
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

export default PrivacyPolicy;