import React from 'react';

const TechCorners: React.FC = () => {
    return (
        <>
            <span className="absolute top-1.5 left-2 font-mono text-[10px] text-zinc-300 select-none pointer-events-none z-20">+</span>
            <span className="absolute top-1.5 right-2 font-mono text-[10px] text-zinc-300 select-none pointer-events-none z-20">+</span>
            <span className="absolute bottom-1.5 left-2 font-mono text-[10px] text-zinc-300 select-none pointer-events-none z-20">+</span>
            <span className="absolute bottom-1.5 right-2 font-mono text-[10px] text-zinc-300 select-none pointer-events-none z-20">+</span>
        </>
    );
};

export default TechCorners;
