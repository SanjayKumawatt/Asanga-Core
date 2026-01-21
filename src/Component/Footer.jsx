import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import logo from "../assets/logo.png"

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };


    return (
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-8 pt-16 pb-8">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand Info */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6 text-white">
                                            <img src={logo} className='h-12' alt="" />
                            
                            <span className="text-xl font-bold tracking-tight">
                                ASANGA CORE PRIVATE LIMITED
                            </span>
                        </div>
                        <p className="text-slate-400 text-lg mb-6 max-w-sm leading-relaxed">
                            Reliable Software Support & Maintenance Services. We ensure your business systems remain secure, stable, and efficient.
                        </p>

                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', tm: 'hero' },
                                { name: 'About Us', tm: 'about' },
                                { name: 'Services', tm: 'services' },
                                { name: 'Process', tm: 'process' },
                                { name: 'Contact', tm: 'contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        onClick={() => scrollToSection(link.tm)}

                                        className="text-slate-400 hover:text-blue-400 hover:pl-2 transition-all duration-300 inline-block"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Privacy Policy', path: '/privacy-policy' },
                                { name: 'Terms of Service', path: '/terms-of-service' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        onClick={scrollToTop}
                                        className="text-slate-400 hover:text-blue-400 hover:pl-2 transition-all duration-300 inline-block"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar: Copyright */}
                <div className="border-t border-slate-800 pt-8 mt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>
                        &copy; {currentYear} <span className="text-slate-300 font-semibold">ASANGA CORE PRIVATE LIMITED</span>. All rights reserved.
                    </p>

                </div>

            </div>
        </footer>
    );
};

export default Footer;