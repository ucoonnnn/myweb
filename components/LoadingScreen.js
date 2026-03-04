"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const t = setTimeout(() => setVisible(false), 1800);
        return () => clearTimeout(t);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-white"
                >
                    {/* Animated ring */}
                    <div className="relative flex items-center justify-center mb-6">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                            className="w-14 h-14 rounded-full border-[3px] border-slate-200 border-t-slate-900"
                        />
                        {/* center dot */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                            className="absolute w-3 h-3 rounded-full bg-slate-900"
                        />
                    </div>

                    {/* Name */}
                    <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-xl font-bold text-slate-900 tracking-tight"
                    >
                        Yusran Rasendriya
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        className="text-sm text-slate-400 mt-1"
                    >
                        Portfolio
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
