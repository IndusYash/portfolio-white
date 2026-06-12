import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import TechCorners from './TechCorners';

interface Project {
    index: string;
    title: string;
    subtitle: string;
    description: string;
    techStack: string[];
    status: 'live' | 'in-progress' | 'completed';
    date: string;
    link?: string;
    highlights: string[];
    accentColor: string;
}

const projects: Project[] = [
    {
        index: '01',
        title: 'DocPilot AI',
        subtitle: 'Agentic Microsoft Word Copilot',
        description:
            'An agentic document copilot that creates, edits, reviews, and manages Word documents through natural language. Built on LangGraph, it autonomously plans, generates, validates page counts via PDF analysis, and self-repairs documents until requirements are met.',
        techStack: ['LangGraph', 'Python', 'OpenAI API', 'DOCX Builder', 'PDF Analysis'],
        status: 'in-progress',
        date: 'May 2026 — Present',
        link: '#',
        highlights: [
            'LangGraph agent framework with autonomous planning',
            'PDF-based page count validation & self-repair loop',
            'Evolving toward a full AI-powered Word Agent',
        ],
        accentColor: '#a78bfa',
    },
    {
        index: '02',
        title: 'Internship Intelligence',
        subtitle: 'AI-Powered Automation Platform',
        description:
            'Automated internship aggregation platform with multi-source scraping using n8n and Playwright. Features ETL pipelines for scraping, normalization, deduplication, and AI-based ranking of internship opportunities with Telegram bot alerts.',
        techStack: ['n8n', 'Playwright', 'Node.js', 'Express.js', 'Telegram Bot'],
        status: 'in-progress',
        date: 'May 2026 — Present',
        link: '#',
        highlights: [
            'Multi-source web scraping & workflow orchestration',
            'ETL pipelines with AI-driven ranking algorithms',
            'Telegram bot integration for real-time alerts',
        ],
        accentColor: '#10b981',
    },
    {
        index: '03',
        title: 'InvestoBot',
        subtitle: 'AI-Powered Investment Chatbot',
        description:
            'A Streamlit-based financial assistant leveraging a locally fine-tuned LLaMA 2 model with RAG for real-time stock lookups and contextual financial insights.',
        techStack: ['Python', 'Streamlit', 'RAG', 'LLaMA 2', 'Financial APIs'],
        status: 'completed',
        date: 'Apr — May 2026',
        link: '#',
        highlights: [
            'Local fine-tuned LLM with RAG pipeline',
            'Real-time stock visualization & lookups',
            'Query-based financial advice engine',
        ],
        accentColor: '#3b82f6',
    },
    {
        index: '04',
        title: 'The Editorial Board',
        subtitle: 'Society Website',
        description:
            'Official society website for event hosting, registrations, and secure user authentication with dynamic event pages and reusable components.',
        techStack: ['React', 'Tailwind CSS', 'Node.js', 'Supabase'],
        status: 'completed',
        date: 'Dec 2025',
        link: '#',
        highlights: [
            'Responsive frontend with dynamic event pages',
            'Supabase auth & database integration',
            'Team collaboration with modular ownership',
        ],
        accentColor: '#6b7280',
    },
];

const StatusDot: React.FC<{ status: Project['status']; color: string }> = ({ status, color }) => {
    const isLiveOrProgress = status === 'in-progress' || status === 'live';
    return (
        <span className="inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider" style={{ color }}>
            <span className="relative flex h-1.5 w-1.5">
                {isLiveOrProgress && (
                    <span
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: color }}
                    />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ backgroundColor: color }} />
            </span>
            {status === 'in-progress' ? 'In Progress' : status === 'live' ? 'Live' : 'Completed'}
        </span>
    );
};

const Projects: React.FC = () => {
    const headingRef = useRef(null);
    const headingInView = useInView(headingRef, { once: true, margin: '-60px' });

    return (
        <section id="projects" className="relative bg-dark-900 overflow-hidden py-28 border-t border-white/5">
            {/* Background elements */}
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
                
                {/* Header */}
                <motion.div
                    ref={headingRef}
                    initial={{ opacity: 0, y: 15 }}
                    animate={headingInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl mb-16 text-left"
                >
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block mb-3">
                        Selected Projects
                    </span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4 leading-tight">
                        Featured Systems
                    </h2>
                    <p className="text-sm md:text-base text-white/40 max-w-xl leading-relaxed">
                        A registry of recent builds, focusing on automated pipeline scraping, agent workflows, and document processing systems.
                    </p>
                </motion.div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, i) => {
                        const projectMetadataMap: Record<string, string> = {
                            '01': 'BRANCH_MAIN // LANGGRAPH_NODE_STABLE // SHA_f40b2a',
                            '02': 'BRANCH_MAIN // N8N_FLOW_ACTIVE // SHA_c11d2e',
                            '03': 'DEPLOYED // STREAMLIT_PORT_8501 // SHA_d94a1b',
                            '04': 'PRODUCTION // SUPABASE_ONLINE // SHA_a10b42',
                        };

                        return (
                            <motion.div
                                key={project.index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="flex flex-col justify-between p-6 md:p-8 rounded-xl tech-border bg-white/[0.01] transition-all duration-300 relative group"
                            >
                                <TechCorners />
                                
                                <div>
                                    {/* Header Row */}
                                    <div className="flex items-center justify-between mb-6">
                                        <span className="font-mono text-xs text-white/25">{project.index}</span>
                                        <div className="flex items-center gap-3">
                                            <StatusDot status={project.status} color={project.accentColor} />
                                            <span className="text-white/30 text-[9px] font-mono uppercase tracking-wider">{project.date}</span>
                                        </div>
                                    </div>

                                    {/* Project Identity */}
                                    <div className="mb-4">
                                        <h3 className="font-display font-bold text-xl text-white leading-tight group-hover:text-white/90 transition-colors">
                                            {project.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9px] text-white/35 mt-1.5">
                                            <span>{project.subtitle}</span>
                                            <span className="text-white/10 select-none">|</span>
                                            <span className="text-white/20 select-all font-bold">[{projectMetadataMap[project.index]}]</span>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="text-xs text-white/50 leading-relaxed mb-6">
                                        {project.description}
                                    </p>

                                    {/* Highlights */}
                                    <div className="mb-8">
                                        <div className="text-[9px] font-mono text-white/20 uppercase tracking-widest mb-3">System Attributes</div>
                                        <ul className="space-y-2">
                                            {project.highlights.map((h, hi) => (
                                                <li key={hi} className="flex items-start gap-2.5 text-xs text-white/45 font-mono">
                                                    <span className="text-white/20 shrink-0 select-none">»</span>
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Tech stack & links bottom row */}
                                <div className="pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/5 text-white/50 border border-white/5"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            className="text-[10px] font-mono text-white/45 group-hover:text-white/80 transition-colors flex items-center gap-1.5"
                                        >
                                            Inspect Source
                                            <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* More on Github */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <a
                        href="https://github.com/IndusYash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/5 bg-white/[0.01] hover:border-white/10 text-xs font-mono text-white/40 hover:text-white transition-all duration-300"
                    >
                        <span>github.com/IndusYash</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Projects;
