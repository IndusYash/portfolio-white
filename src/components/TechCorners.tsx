import React from 'react';

const TechCorners: React.FC = () => {
    return (
        <>
            <span className="absolute top-1 left-1.5 font-mono text-[9px] text-white/25 select-none pointer-events-none z-20">+</span>
            <span className="absolute top-1 right-1.5 font-mono text-[9px] text-white/25 select-none pointer-events-none z-20">+</span>
            <span className="absolute bottom-1 left-1.5 font-mono text-[9px] text-white/25 select-none pointer-events-none z-20">+</span>
            <span className="absolute bottom-1 right-1.5 font-mono text-[9px] text-white/25 select-none pointer-events-none z-20">+</span>
        </>
    );
};

export default TechCorners;
