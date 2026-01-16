"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const MotionLink = motion(Link);

/* ===== VARIANTS ===== */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-16 md:py-20 px-6 md:px-16 flex justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(
            900px 480px at 50% -10%,
            rgba(190, 205, 225, 0.35),
            transparent 60%
          ),
          radial-gradient(
            800px 500px at 15% 30%,
            rgba(215, 225, 240, 0.30),
            transparent 65%
          ),
          #ffffff
        `,
      }}
    >
      {/* DEPTH LAYER */}
      <div
        className="pointer-events-none absolute inset-0
                   bg-gradient-to-b
                   from-white/90 via-white/60 to-white/95"
      />

      <div className="relative z-10 w-full max-w-6xl">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="
            bg-white rounded-3xl
            shadow-[0_28px_60px_-35px_rgba(15,23,42,0.25)]
            border border-slate-100
            px-6 md:px-12 py-10 md:py-12
            flex flex-col md:flex-row items-center
            gap-10 md:gap-12
          "
        >
          {/* LEFT CONTENT */}
          <div className="flex-1 md:pr-8 text-center md:text-left">
            {/* LABEL */}
            <motion.div
              variants={item}
              className="flex items-center justify-center md:justify-start gap-3 mb-4"
            >
              <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
              <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                About
              </span>
            </motion.div>

            {/* TITLE */}
            <motion.h2
              variants={item}
              className="
                text-3xl md:text-5xl font-extrabold
                text-slate-900 mb-4 md:mb-6
                leading-tight tracking-tight
              "
            >
              About Me
            </motion.h2>

            {/* PARAGRAPH 1 */}
            <motion.p
              variants={item}
              className="
                text-base md:text-lg
                text-slate-600 leading-relaxed
                mb-4 max-w-xl mx-auto md:mx-0
              "
            >
              I&apos;m{" "}
              <span className="font-semibold text-slate-900">
                Yusran Rasendriya
              </span>
              , currently studying Informatics at President University. I’m
              passionate about front-end development and enjoy crafting clean,
              efficient, and user-friendly web interfaces.
            </motion.p>

            {/* PARAGRAPH 2 */}
            <motion.p
              variants={item}
              className="
                text-base md:text-lg
                text-slate-600 leading-[1.8]
                mb-8 max-w-xl mx-auto md:mx-0
              "
            >
              I enjoy turning ideas into real products by focusing on good user
              experience, performance, and modern design. I’m also interested in
              cybersecurity and learning how to build more secure web
              applications.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={item}
              className="flex justify-center md:justify-start"
            >
              <MotionLink
                href="/about"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="
                  inline-block px-7 py-3
                  bg-slate-900 text-white
                  text-sm md:text-base font-medium
                  rounded-xl hover:bg-slate-800
                  transition shadow-md
                "
              >
                Learn More
              </MotionLink>
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 20 },
              show: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: "easeOut", delay: 0.25 },
              },
            }}
            className="flex-1 flex justify-center md:justify-end"
          >
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="
                relative w-[220px] h-[220px]
                md:w-[280px] md:h-[280px]
                rounded-2xl overflow-hidden
                bg-slate-100
                shadow-[0_24px_60px_-30px_rgba(15,23,42,0.4)]
                ring-1 ring-black/5
              "
            >
              {/* DECORATION */}
              <div
                className="pointer-events-none absolute -top-6 -left-6
                           w-24 h-24 rounded-2xl
                           bg-slate-900 opacity-[0.06]"
              />

              {/* PROFILE IMAGE */}
              <img
                src="/profile.jpg"
                alt="Yusran Rasendriya"
                className="relative z-10 w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
