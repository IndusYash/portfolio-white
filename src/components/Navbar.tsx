import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Systems', id: 'systems' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' }
];

const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            // Active section tracking
            const scrollPosition = window.scrollY + window.innerHeight / 3;
            let current = '';

            for (const link of navLinks) {
                const el = document.getElementById(link.id);
                if (el) {
                    const top = el.offsetTop;
                    const height = el.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        current = link.id;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
            <motion.nav 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-3xl flex items-center justify-between px-6 py-2.5 rounded-full border border-black/5 bg-white/65 backdrop-blur-xl pointer-events-auto transition-all duration-300 shadow-sm"
                style={{
                    boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.6)' : '0 1px 2px rgba(0, 0, 0, 0.02)',
                    borderColor: scrolled ? 'rgba(0, 0, 0, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                }}
            >
                {/* Logo */}
                <a href="#" className="font-display font-extrabold text-xs tracking-wider text-zinc-900 hover:text-black transition-colors duration-200 uppercase">
                    <span>Yashvardhan</span>
                    <span className="text-accent-purple">.</span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 ${
                                    isActive ? 'text-indigo-600' : 'text-zinc-500 hover:text-black'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="activeNavBackground"
                                        className="absolute inset-0 bg-indigo-50/80 rounded-full -z-10 border border-indigo-100/30"
                                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    />
                                )}
                                {link.name}
                            </a>
                        );
                    })}
                </div>

                {/* Connect / Action */}
                <div className="flex items-center gap-3">
                    <a
                        href="#contact"
                        className="hidden md:inline-flex px-4 py-1.5 rounded-full text-[11px] font-semibold font-mono tracking-tight bg-zinc-900 text-white hover:bg-zinc-800 transition-colors duration-200 shadow-sm"
                    >
                        Connect
                    </a>
                    
                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-zinc-600 hover:text-black p-1"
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
                        className="absolute top-16 left-4 right-4 bg-white/95 border border-black/5 shadow-lg rounded-2xl p-6 flex flex-col gap-3 pointer-events-auto backdrop-blur-xl"
                    >
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className={`py-2 px-3 rounded-xl text-sm font-mono font-medium transition-colors ${
                                        isActive ? 'text-indigo-600 bg-indigo-50/50' : 'text-zinc-600 hover:text-black hover:bg-zinc-50'
                                    }`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            );
                        })}
                        <a
                            href="#contact"
                            className="w-full text-center py-2.5 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 font-semibold text-sm mt-2 font-mono shadow"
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
