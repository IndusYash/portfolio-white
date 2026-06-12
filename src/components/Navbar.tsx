import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLinks = ['Skills', 'Projects', 'Experience', 'Contact'];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
            <motion.nav 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-3xl flex items-center justify-between px-6 py-3 rounded-full border border-white/5 bg-dark-900/40 backdrop-blur-xl pointer-events-auto transition-all duration-300"
                style={{
                    boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.05)' : 'none',
                    borderColor: scrolled ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                }}
            >
                {/* Logo */}
                <a href="#" className="font-display font-bold text-sm tracking-tight text-white/90 hover:text-white transition-colors duration-200">
                    <span>YASHVARDHAN</span>
                    <span className="text-accent-purple">.</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-xs font-mono font-medium text-white/50 hover:text-white transition-colors duration-200"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Hire Me / Action */}
                <div className="flex items-center gap-3">
                    <a
                        href="#contact"
                        className="hidden md:inline-flex px-4 py-1.5 rounded-full text-[11px] font-semibold bg-white text-dark-900 hover:bg-white/95 transition-colors duration-200"
                    >
                        Connect
                    </a>
                    
                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white/70 hover:text-white p-1"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className="w-5 flex flex-col gap-1.5">
                            <span className={`h-[1px] bg-current transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`h-[1px] bg-current transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
                            <span className={`h-[1px] bg-current transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-16 left-4 right-4 bg-dark-900/95 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 pointer-events-auto backdrop-blur-xl"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-white/60 hover:text-white transition-colors py-2 text-sm font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="w-full text-center py-2.5 rounded-xl bg-white text-dark-900 font-semibold text-sm mt-2"
                            onClick={() => setMenuOpen(false)}
                        >
                            Connect
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
