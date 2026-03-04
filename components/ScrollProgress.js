"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const scrolled = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(height > 0 ? (scrolled / height) * 100 : 0);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] bg-transparent">
            <motion.div
                className="h-full bg-slate-900 origin-left"
                style={{ scaleX: progress / 100, transformOrigin: "left" }}
                transition={{ type: "spring", stiffness: 400, damping: 40 }}
            />
        </div>
    );
}
