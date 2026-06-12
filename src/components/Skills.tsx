import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TechCorners from './TechCorners';

const categories = [
    {
        num: '01',
        label: 'Agentic Architectures',
        skills: ['LangGraph', 'Multi-Agent Systems', 'State-Machines', 'CrewAI', 'LangChain', 'LlamaIndex'],
    },
    {
        num: '02',
        label: 'Intelligence & Inference',
        skills: ['OpenAI API', 'Gemini API', 'Ollama', 'Prompt Engineering', 'HuggingFace', 'RAG Pipelines'],
    },
    {
        num: '03',
        label: 'Systems & Data',
        skills: ['Python', 'TypeScript', 'FastAPI', 'Pinecone', 'ChromaDB', 'PGVector', 'Git & GitHub'],
    },
];

interface Node {
    id: string;
    label: string;
    role: string;
    log: string;
}

const pipelineNodes: Node[] = [
    {
        id: 'input',
        label: 'User Query',
        role: 'Trigger',
        log: '⚡ Input received: "Generate structured audit report from research folder"',
    },
    {
        id: 'planner',
        label: 'Planner Agent',
        role: 'LangGraph Director',
        log: '📋 LangGraph: Decomposing query into 3 sequential sub-tasks. Directing to RAG.',
    },
    {
        id: 'rag',
        label: 'RAG Retriever',
        role: 'ChromaDB Lookup',
        log: '🔍 Vector Search: Querying embeddings. Fetched 5 document chunks (Similarity > 0.82).',
    },
    {
        id: 'generator',
        label: 'Writer Agent',
        role: 'LLM Generator',
        log: '🖋️ Generation: Synthesizing document outline. Writing to DOCX buffer via tools.',
    },
    {
        id: 'validator',
        label: 'Validator Agent',
        role: 'Self-Correction',
        log: '✅ Verification: Checking page count & references. No formatting errors. Dispatching output.',
    },
];

const Skills: React.FC = () => {
    const [activeNode, setActiveNode] = useState(0);

    // Auto-cycle the visualizer logs
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveNode((prev) => (prev + 1) % pipelineNodes.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="skills" className="relative min-h-screen bg-dark-900 overflow-hidden py-28 border-t border-white/5">
            {/* Subtle background grids */}
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
                
                {/* Section Header */}
                <div className="max-w-2xl mb-16 text-left">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest block mb-3">
                        Core Capabilities
                    </span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4 leading-tight">
                        Technical Stack & Workflows
                    </h2>
                    <p className="text-sm md:text-base text-white/40 max-w-xl leading-relaxed">
                        The architectures, databases, and LLM orchestration frameworks I design and combine to build production-ready autonomous systems.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* LEFT Column: Skills Dashboard (5 cols) */}
                    <div className="lg:col-span-5 space-y-4">
                        <div className="text-xs font-mono text-white/25 uppercase tracking-wider mb-2">Capabilities Registry</div>
                        {categories.map((cat, i) => (
                            <motion.div
                                key={cat.label}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative p-6 rounded-xl tech-border bg-white/[0.01] transition-all duration-300"
                            >
                                <TechCorners />
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="font-mono text-xs text-white/25">{cat.num}</span>
                                    <h3 className="font-display font-semibold text-sm text-white">{cat.label}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {cat.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-white/[0.03] text-white/60 border border-white/5"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* RIGHT Column: Interactive Agentic Pipeline Visualizer (7 cols) */}
                    <div className="relative lg:col-span-7 p-6 md:p-8 rounded-xl tech-border bg-white/[0.01]">
                        <TechCorners />
                        
                        {/* Background mesh detail */}
                        <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-white/10 select-none">
                            GRAPH_ORCHESTRATION_SERVICE
                        </div>
                        
                        <div className="text-xs font-mono text-white/30 uppercase tracking-wider mb-8 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                            Live Agentic Lifecycle Simulation
                        </div>

                        {/* Node Flow (Vertical list of nodes with connectors) */}
                        <div className="space-y-4 relative z-10">
                            {pipelineNodes.map((node, index) => {
                                const isActive = activeNode === index;
                                return (
                                    <div key={node.id} className="relative">
                                        {/* Connecting Line */}
                                        {index < pipelineNodes.length - 1 && (
                                            <div className="absolute left-6 top-10 bottom-[-20px] w-[1px] bg-white/10">
                                                {isActive && (
                                                    <motion.div
                                                        initial={{ y: 0 }}
                                                        animate={{ y: '100%' }}
                                                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                                        className="w-full h-1/2 bg-gradient-to-b from-accent-purple to-transparent"
                                                    />
                                                )}
                                            </div>
                                        )}
                                        
                                        {/* Node Row */}
                                        <button
                                            onClick={() => setActiveNode(index)}
                                            className="w-full text-left flex items-center gap-4 p-3 rounded-xl transition-all duration-300 group border"
                                            style={{
                                                background: isActive ? 'rgba(255,255,255,0.02)' : 'transparent',
                                                borderColor: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                                            }}
                                        >
                                            {/* Node Indicator */}
                                            <div
                                                className="w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] border transition-all duration-300"
                                                style={{
                                                    background: isActive ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                                                    borderColor: isActive ? '#a78bfa' : 'rgba(255, 255, 255, 0.05)',
                                                    color: isActive ? '#c084fc' : 'rgba(255, 255, 255, 0.4)',
                                                }}
                                            >
                                                {index + 1}
                                            </div>
                                            
                                            {/* Node Labels */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-xs font-semibold transition-colors duration-200 ${isActive ? 'text-white' : 'text-white/40'}`}>
                                                        {node.label}
                                                    </span>
                                                    <span className="text-[9px] font-mono text-white/20">
                                                        ({node.role})
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Status Badge */}
                                            <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border transition-all duration-300 ${
                                                isActive 
                                                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                                    : 'bg-white/5 border-white/5 text-white/20'
                                            }`}>
                                                {isActive ? 'active' : 'idle'}
                                            </span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Console Log Output */}
                        <div className="mt-8 pt-6 border-t border-white/5 font-mono">
                            <div className="text-[10px] text-white/25 uppercase tracking-wider mb-2">Agent Trace Output</div>
                            <div className="bg-black/50 border border-white/5 rounded-xl p-4 min-h-[72px] flex items-center">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeNode}
                                        initial={{ opacity: 0, x: -5 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 5 }}
                                        transition={{ duration: 0.2 }}
                                        className="text-xs text-white/60 text-left w-full leading-relaxed"
                                    >
                                        <span className="text-[#a78bfa]">&gt;_ </span>
                                        {pipelineNodes[activeNode].log}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Skills;
