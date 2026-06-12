import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TechCorners from './TechCorners';

const Artifacts: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Set up scroll hooks for relative parallax translation inside section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Different translation rates for layering/depth effect
    const y1 = useTransform(scrollYProgress, [0, 1], [-50, 80]);
    const y2 = useTransform(scrollYProgress, [0, 1], [30, -100]);
    const y3 = useTransform(scrollYProgress, [0, 1], [-20, 120]);
    const rotate1 = useTransform(scrollYProgress, [0, 1], [-1, 2]);
    const rotate2 = useTransform(scrollYProgress, [0, 1], [2, -2]);
    const rotate3 = useTransform(scrollYProgress, [0, 1], [-2, 1]);

    return (
        <section 
            id="artifacts" 
            ref={sectionRef} 
            className="relative bg-light-bg py-32 border-t border-black/5 lg:min-h-[120vh] overflow-hidden flex flex-col justify-between"
        >
            {/* Grid pattern background */}
            <div className="absolute inset-0 grid-pattern pointer-events-none opacity-40" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
                
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl mb-20 text-left"
                >
                    <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-widest block mb-3">
                        [SYSTEM_OUTPUTS]
                    </span>
                    <h2 className="font-display font-black text-4xl sm:text-5xl text-zinc-900 mb-6 leading-none">
                        GENERATED ARTIFACTS
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-500 max-w-2xl leading-relaxed">
                        Explore the actual logs, structured documents, and network traces compiled automatically by my autonomous agents. I design systems that prove their outcome quality.
                    </p>
                </motion.div>

                {/* Parallax Floating Layout Grid */}
                <div className="relative mt-16 lg:min-h-[650px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Layer 1: DocPilot Document Validation Report (Left / Parallax Y1) */}
                    <motion.div 
                        style={{ y: isMobile ? 0 : y1, rotate: isMobile ? 0 : rotate1 }}
                        className="lg:col-span-4 p-6 rounded-xl border border-black/5 bg-white shadow-lg relative z-20"
                    >
                        <TechCorners />
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 border-b border-zinc-100 pb-3 mb-4 select-none">
                            <span>AUDIT_ASSERTION_CHECKLIST</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold">VERIFIED_OK</span>
                        </div>

                        {/* Document structure */}
                        <div className="text-left font-mono text-[10px] text-zinc-800 space-y-4">
                            <div>
                                <h4 className="font-bold font-display text-zinc-900 text-sm">DocPilot_Audit_Report.docx</h4>
                                <p className="text-[9px] text-zinc-400 mt-0.5">Author: Generator Agent // Schema: Corporate-V2</p>
                            </div>

                            {/* Verification assertions table */}
                            <div className="border border-zinc-100 rounded-lg p-2.5 bg-zinc-50/50 space-y-2">
                                <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-bold">Structural Check Constraints</p>
                                <ul className="space-y-1.5">
                                    <li className="flex justify-between">
                                        <span>• Page limit check: &lt;= 3 pages</span>
                                        <span className="text-emerald-600 font-bold">[PASS (3 pgs)]</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>• Citation match lookup:</span>
                                        <span className="text-emerald-600 font-bold">[PASS (14 citations)]</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>• Header template check:</span>
                                        <span className="text-emerald-600 font-bold">[PASS]</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>• Font sizing assertion:</span>
                                        <span className="text-emerald-600 font-bold">[PASS]</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Small trace code */}
                            <div className="p-3 bg-zinc-950 text-zinc-400 rounded-lg text-[9px] font-mono">
                                <span className="text-indigo-400">&gt;_ </span>
                                checking buffer sizes... size_ok.<br/>
                                <span className="text-indigo-400">&gt;_ </span>
                                asserting layouts... margins=0.75in.
                            </div>
                        </div>
                    </motion.div>

                    {/* Layer 2: Agent Conversation dialogue Feed (Center / Parallax Y2) */}
                    <motion.div 
                        style={{ y: isMobile ? 0 : y2, rotate: isMobile ? 0 : rotate2 }}
                        className="lg:col-span-4 p-6 rounded-xl border border-black/5 bg-white shadow-xl relative z-30"
                    >
                        <TechCorners />
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 border-b border-zinc-100 pb-3 mb-4 select-none">
                            <span>AGENTIC_DLG_CHANNEL</span>
                            <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 font-bold">STREAMING</span>
                        </div>

                        {/* Multi-agent conversation text */}
                        <div className="space-y-3.5 text-left font-mono text-[9.5px] leading-relaxed">
                            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100">
                                <span className="text-indigo-600 font-bold uppercase block mb-1">[Planner_Agent]</span>
                                <span className="text-zinc-600">Initial task parsed. Dispatched handshakes to scraper core. Triggering Handshake listing fetch thread.</span>
                            </div>

                            <div className="p-2.5 rounded-lg bg-indigo-50/20 border border-indigo-100/30">
                                <span className="text-emerald-600 font-bold uppercase block mb-1">[WebScraper_Playwright]</span>
                                <span className="text-zinc-600">Handshake listings extracted. 43 targets fetched. Piping payload to normalizer database connector.</span>
                            </div>

                            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100">
                                <span className="text-blue-600 font-bold uppercase block mb-1">[Deduplication_Filter]</span>
                                <span className="text-zinc-600">Normalizing items... matches found: 18. Removed duplicates. Writing 25 verified listings to PGVector.</span>
                            </div>

                            <div className="p-2.5 rounded-lg bg-emerald-50/20 border border-emerald-100/30">
                                <span className="text-purple-600 font-bold uppercase block mb-1">[Telegram_Service]</span>
                                <span className="text-zinc-600">Dispatched alert payload. Notification pushed to client UI. Execution elapsed: 1800ms.</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Layer 3: Knowledge Graph / Metrics (Right / Parallax Y3) */}
                    <motion.div 
                        style={{ y: isMobile ? 0 : y3, rotate: isMobile ? 0 : rotate3 }}
                        className="lg:col-span-4 p-6 rounded-xl border border-black/5 bg-white shadow-lg relative z-10"
                    >
                        <TechCorners />
                        <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 border-b border-zinc-100 pb-3 mb-4 select-none">
                            <span>METRICS_TELEMETRY</span>
                            <span className="text-indigo-500 font-bold">[SYNC_OK]</span>
                        </div>

                        {/* Live knowledge node map list */}
                        <div className="text-left font-mono text-[10px] space-y-4">
                            <div>
                                <p className="font-bold text-zinc-800 uppercase tracking-wider mb-2">Knowledge Graph Relations</p>
                                <div className="space-y-1.5">
                                    <div className="flex items-center gap-2 p-1.5 bg-zinc-50 border border-zinc-100 rounded">
                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                        <span className="text-zinc-700">"User Query" ➔ "Semantic Intent"</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-1.5 bg-zinc-50 border border-zinc-100 rounded">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span className="text-zinc-700">"Intent" ➔ "n8n_Scrape_Trigger"</span>
                                    </div>
                                    <div className="flex items-center gap-2 p-1.5 bg-zinc-50 border border-zinc-100 rounded">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        <span className="text-zinc-700">"Scrape Payload" ➔ "Vector_Embeddings"</span>
                                    </div>
                                </div>
                            </div>

                            {/* Small Telemetry visual chart */}
                            <div className="border border-zinc-100 rounded-lg p-2.5 bg-zinc-50/50 mt-4 space-y-2">
                                <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">Engine Performance Status</p>
                                <div className="flex items-end gap-1.5 h-12 pt-2">
                                    <div className="flex-1 bg-zinc-200 hover:bg-indigo-400 transition-colors h-[40%]" />
                                    <div className="flex-1 bg-zinc-200 hover:bg-indigo-400 transition-colors h-[60%]" />
                                    <div className="flex-1 bg-zinc-200 hover:bg-indigo-400 transition-colors h-[50%]" />
                                    <div className="flex-1 bg-zinc-200 hover:bg-indigo-400 transition-colors h-[80%]" />
                                    <div className="flex-1 bg-indigo-500 h-[95%]" />
                                </div>
                                <div className="flex justify-between text-[8px] text-zinc-400 pt-1">
                                    <span>T-24H PARSE</span>
                                    <span>AVG RATIO: 98%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Subtle bottom design flourish */}
            <div className="w-full text-center py-6 font-mono text-[9px] text-zinc-400 pointer-events-none select-none">
                [END_OF_TRACE] // AGENT_ORCHESTRATOR_RUNNING
            </div>
        </section>
    );
};

export default Artifacts;
