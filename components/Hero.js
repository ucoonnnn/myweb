"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";

const texts = [
  "Informatics Student",
  "Frontend Developer",
  "Web Security Enthusiast",
  "Building modern web applications",
];

const name = "Hi, I'm Yusran Rasendriya";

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
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 900px 500px at 50% -10%, rgba(165,180,252,0.22), transparent 70%),
          radial-gradient(ellipse 700px 400px at 85% 60%, rgba(94,234,212,0.14), transparent 70%),
          radial-gradient(ellipse 600px 400px at 10% 70%, rgba(196,181,253,0.16), transparent 70%),
          #ffffff
        `,
      }}
    >
      {/* AURORA BLOBS */}
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 14, 0], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.35), rgba(139,92,246,0.2), transparent 70%)" }}
      />
      <motion.div
        animate={{ y: [0, 28, 0], x: [0, -18, 0], scale: [1, 1.12, 1] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1.5 }}
        className="pointer-events-none absolute -bottom-10 -right-10 w-[420px] h-[420px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(45,212,191,0.28), rgba(56,189,248,0.18), transparent 70%)" }}
      />
      <motion.div
        animate={{ y: [0, -16, 0], x: [0, 12, 0], scale: [1, 1.06, 1] }}
        transition={{ repeat: Infinity, duration: 13, ease: "easeInOut", delay: 3 }}
        className="pointer-events-none absolute top-1/2 left-1/3 w-72 h-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(167,139,250,0.22), rgba(196,181,253,0.14), transparent 70%)" }}
      />

      {/* BADGE */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="mb-6 px-5 py-2 rounded-full text-sm bg-white/90 backdrop-blur shadow-sm border border-slate-200 text-slate-600 tracking-wide"
      >
        Crafting modern web experiences
      </motion.div>

      {/* NAME — letter stagger */}
      <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4 leading-tight overflow-hidden px-2">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.035 } } }}
          className="flex flex-wrap justify-center gap-x-[0.18em] gap-y-1"
        >
          {name.split(" ").map((word, wi) => (
            <span key={wi} className="overflow-hidden inline-flex">
              {word.split("").map((char, ci) => (
                <motion.span
                  key={ci}
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    show: { y: "0%", opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.div>
      </div>

      {/* SUBTITLE */}
      <div className="h-8 flex items-center justify-center mb-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-xl text-slate-600"
          >
            {texts[index]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* CTA — magnetic buttons */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.9 }}
        className="flex flex-col sm:flex-row gap-3 items-center"
      >
        <MagneticButton>
          <motion.a
            href="/Yusran_Rasendriya_CV.pdf"
            download="Yusran-Rasendriya-CV.pdf"
            whileTap={{ scale: 0.95 }}
            className="block px-6 py-3 rounded-lg font-medium text-white bg-slate-900 hover:bg-slate-800 shadow-md transition"
          >
            Download CV
          </motion.a>
        </MagneticButton>

        <MagneticButton>
          <motion.a
            href="#contact"
            whileTap={{ scale: 0.95 }}
            className="block px-6 py-3 rounded-lg font-medium border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white shadow-sm transition"
          >
            Let&apos;s Talk
          </motion.a>
        </MagneticButton>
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
