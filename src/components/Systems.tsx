import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TechCorners from './TechCorners';

interface NodeDetail {
    id: string;
    title: string;
    role: string;
    description: string;
    telemetry: string;
    status: string;
    logs: string[];
}

const systemNodes: NodeDetail[] = [
    {
        id: 'prompt',
        title: 'User Prompt Trigger',
        role: 'Gateway Interface',
        description: 'The system accepts unstructured requests, parsing user intent, document templates, and folder directories. It initializes state context variables.',
        telemetry: 'SYS_GATEWAY: active // INTERFACE: WebUI // STACK: FastAPI',
        status: 'RECEIVED',
        logs: [
            '⚡ Initialized query parse session...',
            '📋 Request: "Generate structured audit report from research folder"',
            '🔑 Thread identity assigned: THREAD_882A_X9',
        ]
    },
    {
        id: 'planner',
        title: 'Planner Agent',
        role: 'LangGraph Orchestrator',
        description: 'Decomposes complex requests into a sequential execution graph. It dynamically charts routing paths, sets validation thresholds, and schedules sub-agents.',
        telemetry: 'GRAPH_DIRECTOR: routing // PARALLEL_JOBS: 3 // FRAMEWORK: LangGraph',
        status: 'EXECUTING',
        logs: [
            '🧠 Graph Director: Decomposing target objective...',
            '🗺️ Charted workflow: Scrape -> Analyze -> Generate -> Audit',
            '⛓️ Setting conditional routing node anchors...',
        ]
    },
    {
        id: 'research',
        title: 'Research Agent',
        role: 'Vector RAG Query Engine',
        description: 'Conducts dense document retrieval across local files and databases. Embeds query criteria and ranks matches based on semantic similarity.',
        telemetry: 'RAG_ENGINE: querying // DATABASE: Pinecone // TOP_K: 5',
        status: 'FETCHING',
        logs: [
            '🔍 Querying embeddings database (Pinecone vector store)...',
            '📄 Fetched 5 relevant PDF snippets (Similarity match average: 0.89)',
            '📦 Context injection payload constructed: 4.8KB token buffer',
        ]
    },
    {
        id: 'writer',
        title: 'Writer Agent',
        role: 'LLM Document Synthesizer',
        description: 'Generates structured report drafts by injecting raw data chunks into pre-compiled document templates via DOCX and PDF byte builders.',
        telemetry: 'SYNTHESIS_LLM: active // TOKENS_OUT: ~1.5K // MODEL: GPT-4o',
        status: 'WRITING',
        logs: [
            '🖋️ Document builder spawned: writing segments...',
            '📊 Injecting financial data matrix into template page 3',
            '💾 Serialized output stream: DOCX memory buffer finalized',
        ]
    },
    {
        id: 'validator',
        title: 'Validator Agent',
        role: 'Self-Correction Logic',
        description: 'Performs automated quality audits. Analyzes PDF layout rendering, page count compliance, citation integrity, and formatting guidelines.',
        telemetry: 'AUDITOR: inspecting // TESTS_RUN: 4 // ERROR_LEVEL: MINIMAL',
        status: 'AUDITING',
        logs: [
            '🔎 Initiating post-generation structural audit...',
            '📏 Checking formatting criteria. Found formatting discrepancy: text overflow page 4',
            '⚠️ Assertion Failed: Page limit set at 3 pages. Actual: 4 pages.',
        ]
    },
    {
        id: 'repair',
        title: 'Repair Loop',
        role: 'Feedback Routing Node',
        description: 'If assertions fail, error logs are piped back to the Writer. The agent performs context adjustments and regenerates the failed segments.',
        telemetry: 'REPAIR_STATE: active // ATTEMPTS: 1/3 // RESOLUTION: adjust_margin',
        status: 'CORRECTING',
        logs: [
            '🔄 Repair cycle triggered. Error feed: "overflow page 4"',
            '🔧 Adjusting layout: compressing tables, reducing padding margin to 0.75x',
            '♻️ Re-submitting document layout for evaluation...',
        ]
    },
    {
        id: 'output',
        title: 'Final Compiled Output',
        role: 'Verified Artifact Delivery',
        description: 'The verified output document is finalized, registered into system storage, and dispatched to the user interface with audit trail telemetry.',
        telemetry: 'DISPATCHER: online // OUTPUT_VERIFIED: True // DATA_SIZE: 1.2MB',
        status: 'SUCCESS',
        logs: [
            '✅ Assertion Passed: Structural checks completed successfully',
            '📦 Packaging final audit artifact document: audit_final_v2.docx',
            '🚀 Dispatching to gateway. Workflow completed in 4.2s.',
        ]
    }
];

const Systems: React.FC = () => {
    const [activeNode, setActiveNode] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveNode((prev) => (prev + 1) % systemNodes.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="systems" className="relative bg-light-bg py-28 border-t border-black/5">
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-30" />
            
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
                {/* Title */}
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mb-16 text-left"
                >
                    <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-widest block mb-3">
                        [ORCHESTRATION_LAYER]
                    </span>
                    <h2 className="font-display font-black text-4xl sm:text-5xl text-zinc-900 mb-6 leading-none">
                        HOW MY SYSTEMS THINK
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-500 max-w-2xl leading-relaxed">
                        I build multi-agent state-machines that orchestrate autonomous actions. Instead of single linear inputs, the graph evaluates outcomes, runs assertions, and self-repairs documents in real time.
                    </p>
                </motion.div>

                {/* Sticky layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Natural Scrolling Cards */}
                    <div className="lg:col-span-5 space-y-3">
                        {systemNodes.map((node, index) => {
                            const isActive = activeNode === index;
                            return (
                                <motion.button
                                    key={node.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-20px' }}
                                    transition={{ duration: 0.5, delay: index * 0.06 }}
                                    onClick={() => setActiveNode(index)}
                                    className={`w-full text-left relative p-5 rounded-xl border transition-all duration-300 bg-white block ${
                                        isActive 
                                            ? 'border-indigo-200 shadow-md translate-x-1 ring-1 ring-indigo-500/5' 
                                            : 'border-zinc-200/50 shadow-sm hover:border-zinc-300/85'
                                    }`}
                                >
                                    <TechCorners />
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                            isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-zinc-100 text-zinc-400'
                                        }`}>
                                            0{index + 1}
                                        </span>
                                        <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
                                            {node.role}
                                        </span>
                                    </div>

                                    <h3 className="font-display font-bold text-base text-zinc-900 mb-1.5">
                                        {node.title}
                                    </h3>
                                    <p className="text-[11px] text-zinc-500 leading-normal">
                                        {node.description}
                                    </p>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Right Column: Sticky Graph Visualizer & Logs Dashboard */}
                    <div className="lg:col-span-7 lg:sticky lg:top-28 h-auto min-h-[480px] lg:h-[580px] flex flex-col justify-between p-6 md:p-8 rounded-2xl border border-black/5 bg-white shadow-sm">
                        <TechCorners />
                        
                        {/* Header details */}
                        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400 border-b border-zinc-100 pb-4 mb-4 select-none">
                            <span className="flex items-center gap-1.5 font-semibold">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                PIPELINE_MONITOR_SVC
                            </span>
                            <span>THREAD_ID: ATGW_NODE_4X</span>
                        </div>

                        {/* Interactive Graph SVG Area */}
                        <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
                            {/* Connection path track background */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M 50 40 C 150 40, 150 160, 250 160 C 350 160, 350 280, 450 280"
                                    fill="none"
                                    stroke="#e4e4e7"
                                    strokeWidth="2"
                                    className="hidden" // we will draw dynamic nodes
                                />
                            </svg>

                            {/* Node graph flow */}
                            <div className="flex flex-row flex-wrap items-center justify-center gap-3 md:gap-x-12 md:gap-y-16 w-full max-w-lg relative">
                                {systemNodes.map((node, index) => {
                                    const isActive = activeNode === index;
                                    const isPassed = index < activeNode;

                                    return (
                                        <div key={node.id} className="relative flex items-center group">
                                            {/* Connector line on desktop */}
                                            {index < systemNodes.length - 1 && (
                                                <div className={`hidden md:block absolute left-24 w-12 h-0.5 z-0 transition-colors duration-500 ${
                                                    isPassed ? 'bg-indigo-500' : 'bg-zinc-200'
                                                }`}>
                                                    {isActive && (
                                                        <motion.div
                                                            initial={{ left: 0 }}
                                                            animate={{ left: '100%' }}
                                                            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                                                            className="absolute w-2 h-2 rounded-full bg-indigo-500 -top-[3px] shadow"
                                                        />
                                                    )}
                                                </div>
                                            )}

                                            {/* Node Node */}
                                            <button
                                                onClick={() => setActiveNode(index)}
                                                className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border-2 flex flex-col items-center justify-center p-1 sm:p-2 text-center transition-all duration-500 shadow-sm ${
                                                    isActive 
                                                        ? 'bg-indigo-50 border-indigo-500 scale-105 ring-4 ring-indigo-500/10' 
                                                        : isPassed 
                                                            ? 'bg-zinc-50 border-indigo-400 opacity-80' 
                                                            : 'bg-white border-zinc-200 opacity-60'
                                                }`}
                                            >
                                                <span className={`text-[7px] sm:text-[9px] font-mono font-bold ${
                                                    isActive ? 'text-indigo-600' : 'text-zinc-400'
                                                }`}>
                                                    NODE_0{index + 1}
                                                </span>
                                                <span className={`text-[7px] sm:text-[9px] font-display font-extrabold leading-tight mt-0.5 sm:mt-1 truncate max-w-full ${
                                                    isActive ? 'text-zinc-900' : 'text-zinc-500'
                                                }`}>
                                                    {node.title.split(' ')[0]}
                                                </span>
                                                <span className={`text-[6px] sm:text-[8px] font-mono mt-0.5 sm:mt-1 px-1 rounded uppercase tracking-tighter ${
                                                    isActive 
                                                        ? 'bg-indigo-100 text-indigo-700' 
                                                        : 'bg-zinc-100 text-zinc-400'
                                                }`}>
                                                    {node.status}
                                                </span>
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Console logs output */}
                        <div className="font-mono text-[11px] border-t border-zinc-100 pt-5 mt-4 w-full">
                            <div className="flex items-center justify-between text-[10px] text-zinc-400 uppercase tracking-widest mb-3">
                                <span>EXECUTION_TRACES</span>
                                <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500 font-bold font-mono">
                                    NODE_{systemNodes[activeNode].status}
                                </span>
                            </div>

                            <div className="bg-zinc-950 text-zinc-300 rounded-xl p-4 min-h-[96px] shadow-inner font-mono text-left leading-relaxed">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeNode}
                                        initial={{ opacity: 0, x: -3 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 3 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-1.5"
                                    >
                                        {systemNodes[activeNode].logs.map((log, li) => (
                                            <div key={li} className="flex items-start gap-2 select-all">
                                                <span className="text-indigo-400 select-none">&gt;</span>
                                                <span className={li === systemNodes[activeNode].logs.length - 1 ? 'text-white font-medium' : 'text-zinc-400'}>
                                                    {log}
                                                </span>
                                            </div>
                                        ))}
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

export default Systems;
