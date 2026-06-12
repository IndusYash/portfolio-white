import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Lanyard from './Lanyard';
import TechCorners from './TechCorners';

const SystemBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        const nodeCount = 35;
        const nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.15,
                vy: (Math.random() - 0.5) * 0.15,
                radius: Math.random() * 1.5 + 1,
            });
        }

        const packets: { from: number; to: number; progress: number; speed: number }[] = [];
        const spawnPacket = () => {
            if (nodes.length < 2) return;
            const from = Math.floor(Math.random() * nodes.length);
            let closestIndex = -1;
            let minDist = Infinity;
            for (let i = 0; i < nodes.length; i++) {
                if (i === from) continue;
                const dx = nodes[i].x - nodes[from].x;
                const dy = nodes[i].y - nodes[from].y;
                const dist = dx * dx + dy * dy;
                if (dist < minDist) {
                    minDist = dist;
                    closestIndex = i;
                }
            }
            if (closestIndex !== -1 && minDist < 250000) {
                packets.push({
                    from,
                    to: closestIndex,
                    progress: 0,
                    speed: Math.random() * 0.004 + 0.002,
                });
            }
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            // Technical Grid lines (super light)
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.012)';
            ctx.lineWidth = 1;
            const gridSize = 80;
            for (let x = 0; x < width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += gridSize) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }

            // Draw connections
            ctx.lineWidth = 0.75;
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 200) {
                        const alpha = (1 - dist / 200) * 0.05;
                        ctx.strokeStyle = `rgba(0, 0, 0, ${alpha})`;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes
            nodes.forEach((node) => {
                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 0 || node.x > width) node.vx *= -1;
                if (node.y < 0 || node.y > height) node.vy *= -1;

                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(79, 70, 229, 0.2)';
                ctx.fill();
            });

            // Data packets
            if (Math.random() < 0.03 && packets.length < 12) {
                spawnPacket();
            }

            for (let i = packets.length - 1; i >= 0; i--) {
                const p = packets[i];
                p.progress += p.speed;
                if (p.progress >= 1) {
                    packets.splice(i, 1);
                    continue;
                }

                const fromNode = nodes[p.from];
                const toNode = nodes[p.to];
                if (!fromNode || !toNode) {
                    packets.splice(i, 1);
                    continue;
                }

                const px = fromNode.x + (toNode.x - fromNode.x) * p.progress;
                const py = fromNode.y + (toNode.y - fromNode.y) * p.progress;

                ctx.beginPath();
                ctx.arc(px, py, 1.5, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(79, 70, 229, 0.5)';
                ctx.fill();
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />;
};

const Hero: React.FC = () => {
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
        <section className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-light-bg pt-20 pb-8">
            {/* Subtle background grids */}
            <SystemBackground />
            <div className="absolute inset-0 dot-pattern pointer-events-none opacity-40" />
            <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
            
            {/* Main Fold Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full flex-1 flex items-center">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full py-8">
                    
                    {/* Left Column: Bold Statement & System Builder Focus */}
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="flex-1 max-w-2xl text-left flex flex-col justify-center"
                    >
                        {/* Status flag */}
                        <motion.div variants={itemVariants}>
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-black/5 bg-black/[0.02] text-zinc-500 text-[10px] font-mono tracking-widest uppercase mb-6">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
                                Available for Architecting Workflows
                            </span>
                        </motion.div>
                        
                        {/* Bold Statement Replacement */}
                        <div className="mb-6 select-none">
                            <h1 className="font-display font-black leading-[0.9] tracking-tighter text-left uppercase">
                                <span className="block overflow-hidden mb-3">
                                    <motion.span 
                                        variants={itemVariants}
                                        className="block text-zinc-400 text-xs sm:text-sm tracking-[0.25em] font-mono"
                                    >
                                        [SYSTEM_BUILDER_PROFILE]
                                    </motion.span>
                                </span>
                                <span className="block overflow-hidden mb-1">
                                    <motion.span 
                                        variants={itemVariants}
                                        className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-zinc-900 font-black leading-none"
                                    >
                                        BUILDING
                                    </motion.span>
                                </span>
                                <span className="block overflow-hidden mb-6">
                                    <motion.span 
                                        variants={itemVariants}
                                        className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-indigo-600 font-black leading-none text-gradient"
                                    >
                                        AGENTIC SYSTEMS
                                    </motion.span>
                                </span>
                                <span className="flex flex-col gap-1.5 font-mono text-[11px] sm:text-xs text-zinc-500 mt-4 tracking-wide normal-case">
                                    <motion.span variants={itemVariants} className="flex items-center gap-2">
                                        <span className="text-indigo-500 font-bold">»</span> AI Developer
                                    </motion.span>
                                    <motion.span variants={itemVariants} className="flex items-center gap-2">
                                        <span className="text-indigo-500 font-bold">»</span> Multi-Agent Architect
                                    </motion.span>
                                    <motion.span variants={itemVariants} className="flex items-center gap-2">
                                        <span className="text-indigo-500 font-bold">»</span> Editorial Technology Builder
                                    </motion.span>
                                </span>
                            </h1>
                        </div>

                        {/* Systems-oriented mission bio */}
                        <motion.div variants={itemVariants}>
                            <p className="text-xs sm:text-sm md:text-base text-zinc-600 leading-relaxed max-w-xl">
                                I develop autonomous agent architectures, self-correcting RAG pipelines, and production-grade software engines. Currently designing multi-agent state machines at ATG World to solve complex research and document editing tasks.
                            </p>
                        </motion.div>

                        {/* CTA Links */}
                        <motion.div 
                            variants={itemVariants}
                            className="flex flex-wrap items-center gap-6 mt-8"
                        >
                            <a
                                href="#systems"
                                className="px-5 py-2 rounded-full font-semibold text-xs text-white bg-zinc-900 hover:bg-zinc-800 hover:scale-[1.02] shadow-sm transition-all duration-200"
                            >
                                Explore Systems ⚡
                            </a>
                            <a
                                href="#contact"
                                className="px-5 py-2 rounded-full font-semibold text-xs border border-black/10 hover:border-black/20 text-zinc-600 hover:text-zinc-900 transition-all duration-200"
                            >
                                Get in Touch
                            </a>
                            <div className="flex items-center gap-4 border-l border-black/10 pl-6 h-5">
                                {[
                                    { name: 'GitHub', href: 'https://github.com/IndusYash' },
                                    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yashvardhann/' }
                                ].map((s) => (
                                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                                        className="text-xs text-zinc-400 hover:text-zinc-800 font-mono transition-colors duration-200">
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
                        className="flex-1 w-full lg:max-w-[500px] h-[400px] lg:h-[550px] relative flex justify-center items-center"
                    >
                        <div className="absolute inset-0 rounded-3xl bg-gradient-radial from-indigo-500/[0.03] via-transparent to-transparent blur-3xl pointer-events-none" />
                        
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

            {/* Bottom details block */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 pb-4">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                    <div className="relative tech-border rounded-xl p-4 bg-white shadow-sm">
                        <TechCorners />
                        <span className="font-mono text-[8px] text-indigo-500 font-bold uppercase tracking-wider block mb-1">[FOCUS_01]</span>
                        <h3 className="font-display font-bold text-sm text-zinc-900 mb-1">Agentic State-Machines</h3>
                        <p className="text-[11px] text-zinc-500 leading-normal">
                            Orchestrating autonomous workflows using LangGraph and LangChain. Combining sequential loops, conditional routing, and repair states.
                        </p>
                    </div>

                    <div className="relative tech-border rounded-xl p-4 bg-white shadow-sm">
                        <TechCorners />
                        <span className="font-mono text-[8px] text-indigo-500 font-bold uppercase tracking-wider block mb-1">[FOCUS_02]</span>
                        <h3 className="font-display font-bold text-sm text-zinc-900 mb-1">Self-Correcting RAG</h3>
                        <p className="text-[11px] text-zinc-500 leading-normal">
                            Building dense document retrieval frameworks with vector databases (Pinecone, PGVector) that validate context quality and self-repair answers.
                        </p>
                    </div>

                    <div className="relative tech-border rounded-xl p-4 bg-white shadow-sm">
                        <TechCorners />
                        <span className="font-mono text-[8px] text-indigo-500 font-bold uppercase tracking-wider block mb-1">[METRICS]</span>
                        <h3 className="font-display font-bold text-sm text-zinc-900 mb-1">Yashvardhan Ojha</h3>
                        <ul className="text-[11px] text-zinc-500 font-mono space-y-0.5 mt-1">
                            <li>• B.Tech CSE (Class of 2027)</li>
                            <li>• AI Developer Intern @ ATG World</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
