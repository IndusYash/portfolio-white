import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TechCorners from './TechCorners';

// --- Types ---
interface ProjectCaseStudy {
    id: string;
    index: string;
    title: string;
    subtitle: string;
    mission: string;
    problem: string;
    impact: string;
    capabilities: string[];
    techStack: string[];
    accentColor: string;
}

const caseStudies: ProjectCaseStudy[] = [
    {
        id: 'docpilot',
        index: '01',
        title: 'DocPilot AI',
        subtitle: 'Agentic Word Copilot & Self-Repair System',
        mission: 'Autonomously authoring compliant word documentation through self-correcting agent state-machines.',
        problem: 'Technical and legal documentation requires strict page counts and structural layouts. Human drafting is slow and prone to formatting failures. DocPilot automates synthesis and loops verification checks in a self-repair structure.',
        impact: 'Automated compliant report generation with real-time feedback checks, reducing editing overhead to zero.',
        capabilities: [
            'Autonomous LangGraph planner decomposes structure instructions',
            'PDF-based byte parser validating page count assertions',
            'Context-aware self-repair loops for layout inconsistencies'
        ],
        techStack: ['LangGraph', 'Python', 'OpenAI API', 'DOCX Builder', 'PDF Analysis'],
        accentColor: '#6366f1' // Indigo
    },
    {
        id: 'internship',
        index: '02',
        title: 'Internship Intelligence',
        subtitle: 'AI-Driven Scraping & Deduplication ETL Engine',
        mission: 'Orchestrating multi-source web scrapers and normalizing parsed listings.',
        problem: 'Internship listings are fragmented across dozens of portals with high duplication and noise. Aggregating them requires scraping resilient pipelines and ranking listings by search relevance.',
        impact: 'Processes thousands of target listings daily with custom ranking vectors, alerting users in <60 seconds.',
        capabilities: [
            'n8n workflow orchestrator scheduling parallel Playwright scrapers',
            'AI normalization pipeline filtering duplicative listings',
            'Telegram bot integration dispatching real-time ranked opportunities'
        ],
        techStack: ['n8n', 'Playwright', 'Node.js', 'Express.js', 'Telegram API'],
        accentColor: '#059669' // Emerald
    },
    {
        id: 'investobot',
        index: '03',
        title: 'InvestoBot',
        subtitle: 'Dual-Source Context Financial RAG Assistant',
        mission: 'Fusing real-time stock APIs with semantic context embeddings.',
        problem: 'Standard LLMs cannot answer financial queries accurately due to knowledge limits and hallucinations of changing prices. InvestoBot merges static context files with live market tickers.',
        impact: 'Delivers dynamic financial answers verified by dual-source RAG lookup tables.',
        capabilities: [
            'Vector search database retrieval (Pinecone RAG)',
            'Real-time market ticker API integration',
            'Locally hosted, fine-tuned LLaMA 2 inference prompt fusion'
        ],
        techStack: ['Python', 'Streamlit', 'RAG', 'LLaMA 2', 'Pinecone', 'Financial APIs'],
        accentColor: '#2563eb' // Blue
    },
    {
        id: 'editorial',
        index: '04',
        title: 'The Editorial Board Portal',
        subtitle: 'Campus Publication Platform & Database',
        mission: 'Managing publishing schedules and event registrations for MMMUT.',
        problem: 'University societies struggle to manage auth permissions, registration lists, and article drafts without dedicated database systems.',
        impact: 'Deployed platform handling registrations and content management for the society.',
        capabilities: [
            'Role-based Row Level Security (RLS) policies on Supabase tables',
            'Responsive registry layout handling concurrent event applications',
            'Collaborative workflow pipeline for editor draft submissions'
        ],
        techStack: ['React', 'Tailwind CSS', 'Node.js', 'Supabase DB', 'Vite'],
        accentColor: '#4f46e5' // Indigo accent
    }
];

// --- Interactive Diagrams ---

// 1. DocPilot AI: Self-Repair Loop Visualizer
const DocPilotVisual: React.FC = () => {
    const [step, setStep] = useState(0); // 0: Plan, 1: Write, 2: Validate, 3: Repairing, 4: Success

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => (prev + 1) % 5);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-950 text-zinc-300 rounded-xl relative overflow-hidden font-mono text-[10px]">
            {/* Header telemetry */}
            <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-3">
                <span>GRAPH_EXECUTION: docpilot_session_881</span>
                <span className="text-[9px] px-1 bg-zinc-900 text-indigo-400">STATEFUL</span>
            </div>

            {/* Workflow steps */}
            <div className="flex-1 flex flex-col justify-center gap-3 relative py-4">
                {/* Visual connectors */}
                <div className="absolute left-[34px] top-6 bottom-6 w-0.5 bg-zinc-900 z-0">
                    <div 
                        className="w-full bg-indigo-500 transition-all duration-500"
                        style={{
                            height: `${(step / 4) * 100}%`,
                        }}
                    />
                </div>

                {/* Steps nodes list */}
                {[
                    { id: 0, label: '1. PLANNING GRAPH', desc: 'Planner structures draft nodes' },
                    { id: 1, label: '2. AGENT SYNTHESIS', desc: 'LLM writes document outline' },
                    { id: 2, label: '3. ASSERTION CHECK', desc: 'Validating layout & page bounds' },
                    { id: 3, label: '4. REPAIR ROUTING', desc: 'Refining margins on layout failure' },
                    { id: 4, label: '5. OUTPUT DISPATCH', desc: 'Verified compiled docx saved' }
                ].map((s) => {
                    const isActive = step === s.id;
                    const isCompleted = step > s.id;
                    return (
                        <div key={s.id} className="flex items-center gap-4 z-10 transition-all duration-300">
                            <div className={`w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold text-[8px] border transition-all duration-300 ${
                                isActive 
                                    ? 'bg-indigo-500/10 border-indigo-400 text-indigo-400 shadow-glow' 
                                    : isCompleted
                                        ? 'bg-indigo-500 border-indigo-500 text-white'
                                        : 'bg-zinc-950 border-zinc-800 text-zinc-600'
                            }`}>
                                {isCompleted ? '✓' : s.id + 1}
                            </div>
                            <div className="flex-1 text-left">
                                <p className={`font-bold ${isActive ? 'text-white' : 'text-zinc-500'}`}>{s.label}</p>
                                <p className="text-[8px] text-zinc-600 font-light mt-0.5">{s.desc}</p>
                            </div>
                            {isActive && s.id === 3 && (
                                <span className="text-[8px] px-1 py-0.5 bg-red-950 text-red-400 rounded border border-red-900 animate-pulse">
                                    [REPAIRING_LAYOUT]
                                </span>
                            )}
                            {isActive && s.id === 4 && (
                                <span className="text-[8px] px-1 py-0.5 bg-emerald-950 text-emerald-400 rounded border border-emerald-900 animate-pulse">
                                    [SUCCESS]
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Active Trace Terminal */}
            <div className="bg-black border border-zinc-900 rounded-lg p-3 text-left min-h-[56px]">
                <span className="text-indigo-400 font-bold">&gt; </span>
                <span className="text-zinc-400">
                    {step === 0 && 'Planner: mapped document schema successfully.'}
                    {step === 1 && 'Writer: outputting segments to template buffer...'}
                    {step === 2 && 'Auditor: ASSERT_FAILED: Overflow detected. PDF size 4/3 pages.'}
                    {step === 3 && 'Graph: routing back to Writer with adjustment parameters.'}
                    {step === 4 && 'Audit check passed. File dispatched: report_verified.docx'}
                </span>
            </div>
        </div>
    );
};

// 2. Internship Intelligence: ETL Pipeline Visualizer
const InternshipVisual: React.FC = () => {
    const [jobCount, setJobCount] = useState(128);
    const [activeSource, setActiveSource] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setJobCount((prev) => prev + Math.floor(Math.random() * 4) + 1);
            setActiveSource((prev) => (prev + 1) % 3);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    const sources = ['LinkedIn_API', 'Indeed_Scraper', 'Handshake_Feeds'];

    return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-950 text-zinc-300 rounded-xl relative overflow-hidden font-mono text-[10px]">
            {/* Header */}
            <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-3">
                <span>PIPELINE: internship_etl_daemon</span>
                <span className="text-emerald-400 font-bold tracking-widest uppercase">ACTIVE</span>
            </div>

            {/* ETL Diagram Layout */}
            <div className="flex-1 flex flex-col justify-center gap-4 py-4 relative">
                {/* Grid display */}
                <div className="grid grid-cols-3 gap-2 text-center">
                    {sources.map((src, idx) => {
                        const isActive = activeSource === idx;
                        return (
                            <div key={src} className={`p-2 rounded border transition-all duration-300 ${
                                isActive 
                                    ? 'border-emerald-500/30 bg-emerald-950/10 text-white font-bold' 
                                    : 'border-zinc-900 bg-zinc-950 text-zinc-600'
                            }`}>
                                <span className={`w-1.5 h-1.5 rounded-full inline-block mr-1.5 ${
                                    isActive ? 'bg-emerald-500 animate-ping' : 'bg-zinc-800'
                                }`} />
                                {src.split('_')[0]}
                            </div>
                        );
                    })}
                </div>

                {/* Arrow flows */}
                <div className="text-center text-zinc-600 my-1">
                    <div className="inline-block animate-bounce font-bold text-emerald-500">↓</div>
                </div>

                {/* Processing unit */}
                <div className="p-3 border border-zinc-800 bg-zinc-950/60 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="font-bold text-white uppercase">[Normalizer & Deduplication]</p>
                        <p className="text-[8px] text-zinc-500 mt-0.5">Filtering duplicate listings...</p>
                    </div>
                    <div className="text-right">
                        <p className="text-emerald-400 font-bold font-mono">DEDUP_OK</p>
                        <p className="text-[8px] text-zinc-500 mt-0.5">Vector match &gt; 0.92</p>
                    </div>
                </div>

                {/* Alert delivery */}
                <div className="flex items-center gap-3 mt-1 bg-zinc-900/40 p-2.5 rounded-lg">
                    <span className="text-emerald-500 font-bold text-[14px]">✉</span>
                    <div className="text-left">
                        <p className="font-bold text-zinc-300">Telegram Bot Alert Dispatcher</p>
                        <p className="text-[8px] text-zinc-500">Delivered: New listing ranked #3 in Software Dev</p>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="border-t border-zinc-900 pt-3 flex justify-between font-mono text-[9px] text-zinc-500">
                <span>TOTAL_LISTINGS_PARSED: {jobCount}</span>
                <span className="text-zinc-400 font-bold">INTERVAL: 60S</span>
            </div>
        </div>
    );
};

// 3. InvestoBot: Dual-Source RAG Diagram
const InvestoBotVisual: React.FC = () => {
    const query = 'Query: Get real-time stock details for AAPL';
    const [progress, setProgress] = useState(0); // 0: Idle, 1: DB retrieval, 2: API query, 3: Generation

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev + 1) % 4);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-950 text-zinc-300 rounded-xl relative overflow-hidden font-mono text-[10px]">
            {/* Header */}
            <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-3">
                <span>SERVICE: investobot_rag_pipeline</span>
                <span className="text-blue-400 font-bold tracking-widest">[ONLINE]</span>
            </div>

            {/* Retrieval Graph */}
            <div className="flex-1 flex flex-col justify-center gap-3 py-4 text-left">
                <div className="p-2 bg-zinc-900/50 border border-zinc-800 rounded text-zinc-400">
                    <span className="text-blue-400 font-bold">INPUT: </span>
                    {query}
                </div>

                {/* Flow paths */}
                <div className="grid grid-cols-2 gap-4">
                    <div className={`p-3 rounded border transition-all duration-300 ${
                        progress === 1 
                            ? 'border-blue-500 bg-blue-950/10 text-white font-bold' 
                            : 'border-zinc-900 bg-zinc-950 text-zinc-600'
                    }`}>
                        <p className="font-bold">1. SEMANTIC SEARCH</p>
                        <p className="text-[8px] mt-0.5 text-zinc-500 font-light">Vector matches in Pinecone</p>
                        {progress === 1 && <span className="text-[8px] text-blue-400 animate-pulse font-mono block mt-1">[RETRIEVING...]</span>}
                    </div>

                    <div className={`p-3 rounded border transition-all duration-300 ${
                        progress === 2 
                            ? 'border-blue-500 bg-blue-950/10 text-white font-bold' 
                            : 'border-zinc-900 bg-zinc-950 text-zinc-600'
                    }`}>
                        <p className="font-bold">2. REAL-TIME DATA</p>
                        <p className="text-[8px] mt-0.5 text-zinc-500 font-light">Direct Stock API fetch</p>
                        {progress === 2 && <span className="text-[8px] text-blue-400 animate-pulse font-mono block mt-1">[FETCHING...]</span>}
                    </div>
                </div>

                {/* Fusion node */}
                <div className={`p-3 border rounded-xl flex items-center justify-between transition-all duration-300 ${
                    progress === 3 ? 'border-blue-500 bg-blue-950/10 text-white font-bold' : 'border-zinc-900 bg-zinc-950 text-zinc-600'
                }`}>
                    <div>
                        <p className="font-bold uppercase">3. LLAMA 2 INFERENCE FUSION</p>
                        <p className="text-[8px] text-zinc-500 mt-0.5">Merging vector context and API outputs...</p>
                    </div>
                    {progress === 3 && <span className="text-[8px] text-blue-400 animate-pulse">[INFERENCE]</span>}
                </div>
            </div>

            {/* Bottom telemetry */}
            <div className="border-t border-zinc-900 pt-3 flex justify-between font-mono text-[9px] text-zinc-500">
                <span>RAG_LOOKUP: PINECONE_OK</span>
                <span>LATENCY: 420MS</span>
            </div>
        </div>
    );
};

// 4. The Editorial Board: Dynamic Registry Wireframe
const EditorialVisual: React.FC = () => {
    const [regCount, setRegCount] = useState(48);

    useEffect(() => {
        const interval = setInterval(() => {
            setRegCount((prev) => prev + (Math.random() < 0.4 ? 1 : 0));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-950 text-zinc-300 rounded-xl relative overflow-hidden font-mono text-[10px]">
            {/* Header */}
            <div className="flex justify-between items-center text-zinc-500 border-b border-zinc-900 pb-3">
                <span>SYSTEM: editorial_board_portal</span>
                <span className="text-zinc-500">[VERSION_1.0.4]</span>
            </div>

            {/* Wireframe Mockup */}
            <div className="flex-1 flex flex-col justify-center gap-3 py-4 text-left">
                <div className="p-2 border border-zinc-800 rounded bg-zinc-900/20">
                    <div className="flex justify-between items-center text-[8px] text-zinc-500 border-b border-zinc-900 pb-1.5 mb-1.5">
                        <span>AUTH_GATEWAY: [AUTHORIZED]</span>
                        <span>MEMBER: YASHVARDHAN</span>
                    </div>

                    {/* Registrations List */}
                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center p-1 bg-zinc-900 rounded text-[8px] text-zinc-400">
                            <span>Register Event: Abhyudaya literary Fest</span>
                            <span className="text-emerald-400">ACTIVE</span>
                        </div>
                        <div className="flex justify-between items-center p-1 bg-zinc-900 rounded text-[8px] text-zinc-400">
                            <span>Register Event: Code-A-Thon SIH</span>
                            <span className="text-emerald-400">ACTIVE</span>
                        </div>
                        <div className="flex justify-between items-center p-1 bg-zinc-900 rounded text-[8px] text-zinc-400">
                            <span>Registrations Counter:</span>
                            <span className="text-white font-bold">{regCount} submissions</span>
                        </div>
                    </div>
                </div>

                {/* Supabase row permissions */}
                <div className="p-2.5 border border-zinc-800 bg-zinc-950/60 rounded-xl flex items-center justify-between">
                    <div>
                        <p className="font-bold text-zinc-400 text-[8px] uppercase">[Supabase DB Sync]</p>
                        <p className="text-[8px] text-zinc-600 mt-0.5">Enforcing Row Level Security policies</p>
                    </div>
                    <span className="text-emerald-500 font-bold text-[9px] font-mono">RLS_ONLINE</span>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-zinc-900 pt-3 flex justify-between font-mono text-[9px] text-zinc-500">
                <span>SUPABASE_STATUS: ONLINE</span>
                <span>REGISTRAR_ACTIVE</span>
            </div>
        </div>
    );
};

// --- Projects Main Component ---
const Projects: React.FC = () => {
    return (
        <section id="projects" className="relative bg-light-bg py-32 border-t border-black/5 overflow-hidden">
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />
            
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
                
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mb-24 text-left"
                >
                    <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-widest block mb-3">
                        [CASE_STUDIES]
                    </span>
                    <h2 className="font-display font-black text-4xl sm:text-5xl text-zinc-900 mb-6 leading-none">
                        SYSTEM SHOWCASE
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-500 max-w-2xl leading-relaxed">
                        I do not write code in isolation; I build full-stack systems with structured flows, error-handling capabilities, and automated verification criteria.
                    </p>
                </motion.div>

                {/* Case studies list */}
                <div className="space-y-32">
                    {caseStudies.map((project, i) => {
                        const isEven = i % 2 === 0;
                        return (
                            <div 
                                key={project.id}
                                className={`flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16 ${
                                    isEven ? '' : 'lg:flex-row-reverse'
                                }`}
                            >
                                {/* Left Side: Case Study Narrative */}
                                <motion.div 
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-60px' }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex-1 flex flex-col justify-between"
                                >
                                    <div>
                                        {/* Project metadata header */}
                                        <div className="flex items-center gap-3 mb-4 font-mono text-[10px] text-zinc-400">
                                            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                                                PROJECT_{project.index}
                                            </span>
                                            <span>//</span>
                                            <span>BUILD_VERIFIED</span>
                                        </div>

                                        {/* Project Name and Subtitle */}
                                        <h3 className="font-display font-black text-3xl text-zinc-900 mb-2 leading-tight uppercase">
                                            {project.title}
                                        </h3>
                                        <p className="text-xs font-mono text-zinc-400 mb-6 uppercase tracking-wider">
                                            {project.subtitle}
                                        </p>

                                        {/* Mission statement */}
                                        <div className="relative pl-4 border-l-2 border-indigo-500 mb-6">
                                            <p className="text-sm font-semibold text-zinc-800 leading-relaxed italic">
                                                "{project.mission}"
                                            </p>
                                        </div>

                                        {/* Problem */}
                                        <div className="mb-6">
                                            <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-1.5">The Problem</h4>
                                            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                                                {project.problem}
                                            </p>
                                        </div>

                                        {/* Capabilities */}
                                        <div className="mb-8">
                                            <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-2.5">Key Capabilities</h4>
                                            <ul className="space-y-2">
                                                {project.capabilities.map((c, ci) => (
                                                    <li key={ci} className="flex items-start gap-2.5 text-xs text-zinc-600 font-mono">
                                                        <span className="text-indigo-500 shrink-0 select-none">»</span>
                                                        <span>{c}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Tech Stack and Outcomes */}
                                    <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                                        <div>
                                            <h4 className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-2">Technical Stack</h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.techStack.map((tech) => (
                                                    <span 
                                                        key={tech} 
                                                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 text-zinc-600 border border-zinc-200/50"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="text-left sm:text-right max-w-xs">
                                            <h4 className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-1">Impact & Outcome</h4>
                                            <p className="text-[11px] font-mono text-zinc-800 font-medium leading-relaxed">
                                                {project.impact}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Right Side: Dynamic SVG Workflows */}
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: '-60px' }}
                                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex-1 min-h-[360px] md:min-h-[420px] relative flex"
                                >
                                    <div className="w-full flex p-1.5 rounded-2xl border border-black/5 bg-zinc-900 shadow-xl relative overflow-hidden">
                                        <TechCorners />
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-radial from-white/[0.02] via-transparent to-transparent pointer-events-none" />
                                        
                                        {/* Render project workflow artifact */}
                                        {project.id === 'docpilot' && <DocPilotVisual />}
                                        {project.id === 'internship' && <InternshipVisual />}
                                        {project.id === 'investobot' && <InvestoBotVisual />}
                                        {project.id === 'editorial' && <EditorialVisual />}
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>

                {/* More on Github */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 text-center"
                >
                    <a
                        href="https://github.com/IndusYash"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-black/5 bg-white hover:border-black/15 text-xs font-mono font-medium text-zinc-500 hover:text-zinc-900 shadow-sm transition-all duration-300"
                    >
                        <span>Inspect Repositories: github.com/IndusYash</span>
                        <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default Projects;
