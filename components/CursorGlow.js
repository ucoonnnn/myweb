"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
    const [pos, setPos] = useState({ x: -200, y: -200 });
    const [hovering, setHovering] = useState(false);
    const [clicking, setClicking] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // disable on touch devices
        const isTouch = window.matchMedia("(pointer: coarse)").matches;
        if (isTouch) return;

        // hide native cursor
        document.documentElement.style.cursor = "none";

        const move = (e) => {
            setPos({ x: e.clientX, y: e.clientY });
            setVisible(true);
        };
        const down = () => setClicking(true);
        const up = () => setClicking(false);
        const over = (e) => {
            if (e.target.closest("a, button, [role='button'], input, textarea")) {
                setHovering(true);
            } else {
                setHovering(false);
            }
        };
        const leave = () => setVisible(false);

        window.addEventListener("mousemove", move);
        window.addEventListener("mousedown", down);
        window.addEventListener("mouseup", up);
        window.addEventListener("mouseover", over);
        window.addEventListener("mouseleave", leave);

        return () => {
            document.documentElement.style.cursor = "";
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mousedown", down);
            window.removeEventListener("mouseup", up);
            window.removeEventListener("mouseover", over);
            window.removeEventListener("mouseleave", leave);
        };
    }, []);

    return (
        <>
            {/* DOT — tight spring, follows exactly */}
            <motion.div
                className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full bg-slate-900"
                animate={{
                    x: pos.x - 4,
                    y: pos.y - 4,
                    scale: clicking ? 0.4 : hovering ? 0 : 1,
                    opacity: visible ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 900, damping: 30, mass: 0.2 }}
                style={{ width: 8, height: 8 }}
            />

            {/* RING — lazy spring, lags behind */}
            <motion.div
                className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full border border-slate-900"
                animate={{
                    x: pos.x - (hovering ? 22 : 16),
                    y: pos.y - (hovering ? 22 : 16),
                    width: hovering ? 44 : clicking ? 24 : 32,
                    height: hovering ? 44 : clicking ? 24 : 32,
                    opacity: visible ? (hovering ? 0.6 : 0.35) : 0,
                    backgroundColor: hovering ? "rgba(15,23,42,0.06)" : "transparent",
                }}
                transition={{ type: "spring", stiffness: 200, damping: 26, mass: 0.5 }}
            />
        </>
    );
}
