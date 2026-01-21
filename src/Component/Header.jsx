import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Menu, X } from 'lucide-react';
import logo from "../assets/logo.png"

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Overview', tm: 'hero' },
        { name: 'About', tm: 'about' },
        // { name: 'Team', tm: 'team' },
        { name: 'Services', tm: 'services' },
        { name: 'Process', tm: 'process' },
        { name: 'Enterprises', tm: 'enterprises' },
        { name: 'Contact', tm: 'contact' },
    ];

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
            {/* Main Header Container */}
            <header className="w-full max-w-7xl bg-indigo-50/80 backdrop-blur-md border border-white/40 shadow-lg rounded-2xl px-4 py-3 md:px-6 flex items-center justify-between">

                {/* Left: Logo & Company Name */}
                <Link to={"/"} className="flex  items-center gap-3">
                <img src={logo} className='h-12' alt="" />
                    
                    <div className="flex flex-col">
                        <h1 className="text-xl font-bold text-slate-800 leading-tight">
                            ASANGA CORE PRIVATE LIMITED
                        </h1>
                        <span className="text-xs font-medium text-slate-500">
                            Innovating the Future
                        </span>
                    </div>
                </Link>

                {/* Center: Navigation Pill (Desktop) */}
                <nav className="hidden lg:flex items-center bg-white/60 border border-white/50 rounded-full px-1 py-1 shadow-sm">
                    <ul className="flex items-center gap-1">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    key={link.path}
                                    onClick={() => scrollToSection(link.tm)}

                                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-700 hover:bg-white rounded-full transition-all duration-200 block"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Right: CTA Button & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => scrollToSection("contact")}

                        className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full shadow-md transition-colors duration-200">
                        Get Started
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 text-slate-700 hover:bg-black/5 rounded-full"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Dropdown (Optional for responsiveness) */}
            {isMobileMenuOpen && (
                <div className="absolute top-24 left-4 right-4 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-100 p-4 lg:hidden flex flex-col gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            onClick={() => scrollToSection(link.tm)}

                            className="px-4 py-3 text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-600 rounded-xl"
                            // onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    
                </div>
            )}
        </div>
    );
};

export default Header;