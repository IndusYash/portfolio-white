import React from 'react';
import { motion } from 'framer-motion';
import Lanyard from './Lanyard';
import TechCorners from './TechCorners';

const Hero: React.FC = () => {
    // Stagger container variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.08,
            }
        }
    };

    // Stagger child items variants with clean easeOutExpo curve
    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1] as const // Antigravity-style slow deceleration
            }
        }
    };

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-900 pt-20">
            {/* Subtle background grids */}
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-40" />
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            
            {/* Main content container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 min-h-[calc(100vh-80px)] py-12">
                    
                    {/* Left Column: Elegant Typography & Bio */}
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex-1 max-w-2xl text-left flex flex-col justify-center"
                    >
                        {/* Status flag */}
                        <motion.div variants={itemVariants}>
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-[10px] font-mono tracking-widest uppercase mb-6">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
                                Available for Collaborations
                            </span>
                        </motion.div>
                        
                        {/* Title */}
                        <motion.div variants={itemVariants}>
                            <h1 className="font-display font-bold leading-[1.05] tracking-tight mb-6">
                                <span className="block text-4xl sm:text-5xl md:text-6xl text-white">
                                    Yashvardhan Ojha
                                </span>
                                <span className="block text-2xl sm:text-3xl md:text-4xl text-white/40 mt-1 font-light">
                                    AI Systems & Software Engineer.
                                </span>
                            </h1>
                        </motion.div>

                        {/* Bio paragraph */}
                        <motion.div variants={itemVariants}>
                            <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-xl">
                                I develop autonomous agent architectures, design custom retrieval pipelines (RAG), and build production-ready software systems. Currently exploring multi-agent workflow state-machines as an AI Developer Intern at ATG World.
                            </p>
                        </motion.div>

                        {/* Structured Focus Areas Bento Grid */}
                        <motion.div 
                            variants={itemVariants}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 max-w-xl"
                        >
                            <div className="relative tech-border rounded-xl p-4 bg-white/[0.01]">
                                <TechCorners />
                                <h3 className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-2.5">Focus Areas</h3>
                                <ul className="text-xs text-white/65 space-y-1.5 font-mono">
                                    <li>» Multi-Agent Flows</li>
                                    <li>» Self-Correcting RAG</li>
                                    <li>» Document Intelligence</li>
                                </ul>
                            </div>
                            <div className="relative tech-border rounded-xl p-4 bg-white/[0.01]">
                                <TechCorners />
                                <h3 className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-2.5">Education & Role</h3>
                                <ul className="text-xs text-white/65 space-y-1.5 font-mono">
                                    <li>» AI Intern, ATG World</li>
                                    <li>» B.Tech CSE, MMMUT (2027)</li>
                                    <li>» Sec, Editorial Board</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Call to Actions & Social Links */}
                        <motion.div 
                            variants={itemVariants}
                            className="flex flex-wrap items-center gap-6 mt-10"
                        >
                            <a
                                href="#projects"
                                className="px-6 py-2.5 rounded-full font-semibold text-xs text-dark-900 bg-white hover:bg-white/95 hover:scale-[1.03] transition-all duration-200"
                            >
                                View Selected Work ↗
                            </a>
                            <a
                                href="#contact"
                                className="px-6 py-2.5 rounded-full font-semibold text-xs border border-white/10 hover:border-white/20 text-white/70 hover:text-white transition-all duration-200"
                            >
                                Contact Details
                            </a>
                            <div className="flex items-center gap-4 border-l border-white/10 pl-6 h-5">
                                {[
                                    { name: 'GitHub', href: 'https://github.com/IndusYash', icon: 'github' },
                                    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yashvardhann/', icon: 'linkedin' }
                                ].map((s) => (
                                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                                        className="text-xs text-white/40 hover:text-white font-mono transition-colors duration-200">
                                        {s.name}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Sleek 3D Lanyard Interactive Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 w-full lg:max-w-[500px] h-[480px] lg:h-[650px] relative flex justify-center items-center"
                    >
                        <div className="absolute inset-0 rounded-3xl bg-gradient-radial from-white/[0.02] via-transparent to-transparent blur-3xl pointer-events-none" />
                        
                        <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
                            <Lanyard
                                position={[0, 0, 7.6]}
                                gravity={[0, -35, 0]}
                                className="w-full h-full"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
            
            {/* Refined clean Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-px h-6 bg-white/20"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
