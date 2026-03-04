"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import MagneticButton from "./MagneticButton";

const projects = [
  {
    number: "01",
    title: "Disnaker Bekasi Website",
    description:
      "Official government public service website built during internship at Diskominfosantik using MERN Stack, featuring dynamic CMS and admin dashboard.",
    tags: ["MERN Stack", "React", "CMS"],
    image: "/projects/disnaker.png",
  },
  {
    number: "02",
    title: "Balitbang Bekasi Website",
    description:
      "Official website for the Research & Development Agency of Bekasi Regency. Built with React, presenting institutional profiles and research activities.",
    tags: ["React", "Tailwind CSS", "REST API"],
    image: "/projects/balitbang.png",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description:
      "A modern portfolio site built with Next.js and Tailwind CSS to showcase skills and projects with smooth animations.",
    tags: ["Next.js", "Framer Motion"],
    image: "/projects/portfolio.png",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(900px 480px at 50% -10%, rgba(190, 205, 225, 0.35), transparent 60%),
          radial-gradient(800px 500px at 85% 35%, rgba(215, 225, 240, 0.30), transparent 65%),
          #ffffff
        `,
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white/95" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative z-10 w-full max-w-6xl"
      >
        {/* HEADER */}
        <motion.div variants={item} className="flex items-center justify-center md:justify-start gap-3 mb-4">
          <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
          <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Projects</span>
        </motion.div>

        <motion.h2
          variants={item}
          className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight text-center md:text-left"
        >
          My Projects
        </motion.h2>
        <motion.p
          variants={item}
          className="text-base md:text-lg text-slate-600 mb-14 max-w-xl text-center md:text-left mx-auto md:mx-0"
        >
          A selection of real-world projects built with clean UI and solid engineering.
        </motion.p>

        {/* IMAGE CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <motion.div key={p.number} variants={item}>
              <TiltCard className="h-full" intensity={6}>
                <div className="group bg-white rounded-[2rem] border border-slate-100 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.25)] overflow-hidden h-full flex flex-col hover:shadow-[0_28px_60px_-25px_rgba(15,23,42,0.35)] transition-shadow">

                  {/* IMAGE */}
                  <div className="relative w-full aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* number badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold tracking-widest px-2.5 py-1 rounded-full">
                      {p.number}
                    </div>
                    {/* arrow */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-slate-400 group-hover:text-slate-900 group-hover:bg-white transition-all">
                      →
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col gap-3 p-6 flex-1">
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed flex-1">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-3 py-1 rounded-full bg-slate-900 text-white font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center"
        >
          <MagneticButton>
            <motion.a
              href="/projects"
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-slate-800 transition shadow-md"
            >
              View All Projects →
            </motion.a>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
