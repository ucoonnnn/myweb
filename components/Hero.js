"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const texts = [
  "Informatics Student",
  "Frontend Developer",
  "Web Security Enthusiast",
  "Building modern web applications",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center
                 text-center px-6 overflow-hidden"
      style={{
        background: `
          radial-gradient(
            900px 480px at 50% -5%,
            rgba(180, 195, 215, 0.45),
            transparent 60%
          ),
          radial-gradient(
            900px 520px at 85% 25%,
            rgba(205, 215, 230, 0.40),
            transparent 65%
          ),
          radial-gradient(
            900px 520px at 15% 25%,
            rgba(210, 220, 235, 0.35),
            transparent 65%
          ),
          #ffffff
        `,
      }}
    >
      {/* BADGE */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="
          mb-6 px-5 py-2 rounded-full text-sm
          bg-white/90 backdrop-blur
          shadow-sm border border-slate-200
          text-slate-600 tracking-wide
        "
      >
        Crafting modern web experiences
      </motion.div>

      {/* NAME */}
      <motion.h1
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="
          text-5xl md:text-6xl font-extrabold
          text-slate-900 mb-4 leading-tight
        "
      >
        Hi, I&apos;m Yusran Rasendriya
      </motion.h1>

      {/* SUBTITLE */}
      <div className="h-8 flex items-center justify-center mb-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6 }}
            className="text-lg md:text-xl text-slate-600"
          >
            {texts[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="flex gap-4"
      >
        {/* DOWNLOAD CV */}
        <motion.a
          href="/Yusran_Rasendriya_CV.pdf"
          download="Yusran-Rasendriya-CV.pdf"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="
            px-6 py-3 rounded-lg font-medium text-white
            bg-slate-900 hover:bg-slate-800
            shadow-md transition
          "
        >
          Download CV
        </motion.a>

        {/* CONTACT */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="
            px-6 py-3 rounded-lg font-medium
            border border-slate-900 text-slate-900
            hover:bg-slate-900 hover:text-white
            shadow-sm transition
          "
        >
          Let&apos;s Talk
        </motion.a>
      </motion.div>

      {/* FOOTER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="mt-10 text-sm text-slate-400"
      >
        Based in Indonesia · Open for collaboration
      </motion.div>
    </section>
  );
}
