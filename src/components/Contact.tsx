import React from 'react';
import { motion } from 'framer-motion';

/* ─── Data ─────────────────────────────────────────────────────────────────── */

const socials = [
    {
        name: 'Email',
        label: 'yashvardhanojha8217@gmail.com',
        href: 'mailto:yashvardhanojha8217@gmail.com',
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
        ),
    },
    {
        name: 'GitHub',
        label: '@IndusYash',
        href: 'https://github.com/IndusYash',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
    {
        name: 'LinkedIn',
        label: 'in/yashvardhann',
        href: 'https://www.linkedin.com/in/yashvardhann/',
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
];

const quickInfo = [
    { label: 'Location', value: 'Gorakhpur, India' },
    { label: 'University', value: 'MMMUT, Gorakhpur' },
    { label: 'Degree', value: 'B.Tech CSE (2023–2027)' },
    { label: 'Phone', value: '+91-7905962546' },
];

/* ─── Contact Section ──────────────────────────────────────────────────────── */

const Contact: React.FC = () => {
    return (
        <section id="contact" className="relative bg-dark-900 overflow-hidden pt-28 pb-12 border-t border-white/5">
            {/* Background elements */}
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block mb-3">
                        Inquiries & Channels
                    </span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4 leading-tight">
                        Get In Touch
                    </h2>
                    <p className="text-sm text-white/40 max-w-md mx-auto leading-relaxed">
                        Open to collaborations, engineering opportunities, and interesting discussions about agentic AI architectures.
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                    {socials.map((s, i) => (
                        <motion.a
                            key={s.name}
                            href={s.href}
                            target={s.href.startsWith('mailto') ? undefined : '_blank'}
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group rounded-2xl p-6 flex items-center gap-4 border border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02] transition-all duration-300 hover:scale-[1.01]"
                        >
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white/40 group-hover:text-white/80 transition-colors duration-200" style={{ background: 'rgba(255,255,255,0.03)' }}>
                                {s.icon}
                            </div>
                            <div>
                                <p className="text-white/20 text-[9px] font-mono uppercase tracking-widest">{s.name}</p>
                                <p className="text-white/60 text-xs font-mono font-medium group-hover:text-white/80 transition-colors duration-200">{s.label}</p>
                            </div>
                            <svg className="w-3.5 h-3.5 ml-auto text-white/10 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </motion.a>
                    ))}
                </div>

                {/* Quick Info Row */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-12 mb-16"
                >
                    {quickInfo.map((info) => (
                        <div key={info.label} className="text-center">
                            <p className="text-white/20 text-[9px] font-mono uppercase tracking-widest mb-1.5">{info.label}</p>
                            <p className="text-white/50 text-xs font-semibold">{info.value}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent mb-8" />

                {/* Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono">
                    <p className="text-white/15 text-[10px]">
                        © {new Date().getFullYear()} Yashvardhan Ojha. Built with React & Three.js.
                    </p>
                    <div className="flex items-center gap-5">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                                rel="noopener noreferrer"
                                className="text-white/20 hover:text-white/60 transition-colors duration-200"
                                aria-label={s.name}
                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
