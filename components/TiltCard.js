"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function TiltCard({ children, className = "", intensity = 8 }) {
    const ref = useRef(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

    const handleMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const midX = rect.width / 2;
        const midY = rect.height / 2;

        setTilt({
            rotateX: ((y - midY) / midY) * -intensity,
            rotateY: ((x - midX) / midX) * intensity,
        });
        setGlare({
            x: (x / rect.width) * 100,
            y: (y / rect.height) * 100,
            opacity: 0.08,
        });
    };

    const reset = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setGlare((g) => ({ ...g, opacity: 0 }));
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            style={{ transformStyle: "preserve-3d", perspective: 900 }}
            className={`relative ${className}`}
        >
            {/* glare highlight */}
            <div
                className="pointer-events-none absolute inset-0 rounded-2xl z-10 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.55), transparent 60%)`,
                    opacity: glare.opacity,
                }}
            />
            {children}
        </motion.div>
    );
}
