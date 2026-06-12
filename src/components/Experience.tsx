import React from 'react';
import { motion } from 'framer-motion';
import TechCorners from './TechCorners';

interface Milestone {
    index: string;
    role: string;
    organization: string;
    period: string;
    type: string;
    contribution: string;
    bullets: string[];
    techStack?: string[];
    accentColor: string;
}

const milestones: Milestone[] = [
    {
        index: '04',
        role: 'AI Developer Intern',
        organization: 'ATG World Networks',
        period: 'May 2026 — Present',
        type: 'Active Professional Practice',
        contribution: 'Designing autonomous multi-agent state machines and self-correcting RAG retrieval engines.',
        bullets: [
            'Building and exploring stateful multi-agent workflows using LangGraph and LangChain',
            'Integrating self-correcting prompt iterations for document structural check engines',
            'Collaborating on enterprise-ready AI services utilizing vector databases and advanced tool calling'
        ],
        techStack: ['LangGraph', 'LangChain', 'LLMs', 'Prompt Engineering', 'Vector DBs'],
        accentColor: '#8b5cf6' // Violet
    },
    {
        index: '03',
        role: 'Secretary of Publishing',
        organization: 'The Editorial Board (MMMUT Official)',
        period: '2026 — 2027',
        type: 'Official University Office',
        contribution: 'Elected to manage university publishing calendars and digital event media registries.',
        bullets: [
            'Overseeing editorial review cycles and managing a collaborative team of writers',
            'Automated society content pipelines to sync registrations with secure auth gates'
        ],
        techStack: ['React', 'Supabase DB', 'RLS Policies', 'Vite'],
        accentColor: '#6366f1' // Indigo
    },
    {
        index: '02',
        role: 'Executive Member & Organizer',
        organization: 'FLUX & Abhyudaya Festival',
        period: '2025 — 2027',
        type: 'Leadership & Events',
        contribution: 'Led registration systems and coordinated lit-cultural hackathons for MMMUT.',
        bullets: [
            'Coordinated event registration workflows for Abhyudaya literary Fest',
            'Mentored CSE freshmen on structural programming concepts and github repository usage'
        ],
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Project Scheduling'],
        accentColor: '#059669' // Emerald
    },
    {
        index: '01',
        role: 'SIH Competitor & FLUX Founding Member',
        organization: 'MMMUT University Campus',
        period: '2024 — 2027',
        type: 'Foundations & Hackathons',
        contribution: 'Established core coding foundations and represented university in competitive problem solving.',
        bullets: [
            'Selected for Smart India Hackathon (SIH) internal qualifiers at MMMUT',
            'Co-founded FLUX, the official CSE department society to coordinate developer hackathons'
        ],
        techStack: ['Python', 'Data Structures', 'Git', 'System Layouts'],
        accentColor: '#2563eb' // Blue
    }
];

const Experience: React.FC = () => {
    return (
        <section id="experience" className="relative bg-light-bg py-28 border-t border-black/5">
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 w-full">
                
                {/* Heading */}
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20 text-left"
                >
                    <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-widest block mb-3">
                        [GROWTH_TIMELINE]
                    </span>
                    <h2 className="font-display font-black text-4xl sm:text-5xl text-zinc-900 mb-4 leading-none">
                        HISTORY & EXPERIENCE
                    </h2>
                    <p className="text-sm text-zinc-500 max-w-xl leading-relaxed">
                        My career checkpoints, campus leadership positions, and professional developer achievements.
                    </p>
                </motion.div>

                {/* Vertical Timeline Track */}
                <div className="relative border-l border-zinc-200 ml-4 md:ml-6 space-y-12">
                    {milestones.map((m) => (
                        <motion.div 
                            key={m.index}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="relative pl-8 group"
                        >
                            {/* Circle Node on line */}
                            <div className="absolute left-[-6px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors duration-300 z-10" />

                            {/* Timeline Card */}
                            <div className="relative p-6 md:p-8 rounded-xl border border-black/5 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                                <TechCorners />

                                {/* Card Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 font-mono text-[10px] text-zinc-400">
                                    <span className="font-bold px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 w-fit">
                                        STAGE_{m.index} // {m.type.toUpperCase()}
                                    </span>
                                    <span className="font-medium text-zinc-500">{m.period}</span>
                                </div>

                                {/* Title */}
                                <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-900 leading-tight">
                                    {m.role}
                                </h3>
                                <p className="text-xs font-mono text-indigo-500 mt-1 uppercase font-semibold">
                                    {m.organization}
                                </p>

                                {/* Contribution quote */}
                                <p className="text-xs text-zinc-600 leading-relaxed italic mt-4 font-light border-l border-zinc-200 pl-3">
                                    "{m.contribution}"
                                </p>

                                {/* Bullets */}
                                <ul className="mt-5 space-y-2 text-left text-xs sm:text-sm text-zinc-500">
                                    {m.bullets.map((b, bi) => (
                                        <li key={bi} className="flex items-start gap-2">
                                            <span className="text-indigo-500 shrink-0 font-bold">•</span>
                                            <span className="leading-relaxed">{b}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Tech stack */}
                                {m.techStack && (
                                    <div className="pt-5 border-t border-zinc-100 mt-5 flex flex-wrap gap-1.5">
                                        {m.techStack.map((tech) => (
                                            <span 
                                                key={tech} 
                                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-50 text-zinc-500 border border-zinc-200/50"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Progress bar info */}
                <div className="mt-16 pt-6 border-t border-zinc-100 flex justify-between items-center font-mono text-[10px] text-zinc-400 select-none">
                    <span>GROWTH_PROGRESS_MONITOR</span>
                    <span>TIMELINE: SYNC_VERIFIED</span>
                </div>

            </div>
        </section>
    );
};

export default Experience;
