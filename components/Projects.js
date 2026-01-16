"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    title: "Disnaker Bekasi Website",
    description:
      "An official government public service website developed using the MERN Stack during my internship at Diskominfosantik. The system supports dynamic content management, public information dissemination, and an admin dashboard for internal operations.",
    tags: ["MERN Stack", "React", "Public Service", "CMS"],
  },
  {
    title: "Balitbang Bekasi Website",
    description:
      "An official website for the Research and Development Agency (Balitbang/Bapelitbangda) of Bekasi Regency. Built using React to present institutional profiles, research activities, agendas, and public information with a clean and responsive interface.",
    tags: ["React", "Tailwind CSS", "REST API", "Government"],
  },
  {
    title: "Personal Portfolio",
    description:
      "A modern and elegant personal portfolio website built with Next.js and Tailwind CSS to showcase my profile, skills, and selected projects with smooth animations and clean UI.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
];

/* ===== ANIMATION VARIANTS ===== */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(
            900px 480px at 50% -10%,
            rgba(190, 205, 225, 0.35),
            transparent 60%
          ),
          radial-gradient(
            800px 500px at 85% 35%,
            rgba(215, 225, 240, 0.30),
            transparent 65%
          ),
          #ffffff
        `,
      }}
    >
      {/* depth layer */}
      <div
        className="pointer-events-none absolute inset-0
                   bg-gradient-to-b
                   from-white/90 via-white/60 to-white/95"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 w-full max-w-6xl
                   grid grid-cols-1 md:grid-cols-[0.9fr,1.1fr]
                   gap-10 md:gap-14 items-start"
      >
        {/* LEFT – TEXT */}
        <div className="md:pr-6 text-center md:text-left">
          <motion.div
            variants={item}
            className="flex items-center justify-center md:justify-start gap-3 mb-4"
          >
            <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
            <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Projects
            </span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-3xl md:text-5xl font-extrabold
                       text-slate-900 mb-4 leading-tight tracking-tight"
          >
            My Projects
          </motion.h2>

          <motion.p
            variants={item}
            className="text-base md:text-lg text-slate-600
                       leading-relaxed mb-8 max-w-xl mx-auto md:mx-0"
          >
            A selection of projects focusing on government websites and modern
            web applications, built with clean UI, solid engineering practices,
            and real-world implementation experience.
          </motion.p>

          <motion.div variants={item}>
            <motion.a
              href="/projects"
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
              View All Projects
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT – PROJECT LIST */}
        <div className="space-y-5">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="
                group bg-white
                border border-slate-200
                rounded-2xl px-6 md:px-7 py-5 md:py-6
                shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]
                cursor-pointer transition-transform
              "
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    className="text-lg md:text-[1.3rem]
                               font-semibold text-slate-900 mb-2
                               group-hover:text-slate-950 transition-colors"
                  >
                    {project.title}
                  </h3>

                  <p
                    className="text-sm md:text-[15px]
                               text-slate-600 leading-relaxed mb-3"
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="
                          text-xs md:text-[11px]
                          px-3 py-1 rounded-full
                          bg-slate-50 text-slate-600
                          border border-slate-200
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  className="mt-1 text-slate-300
                             group-hover:text-slate-900
                             transition-colors"
                >
                  →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
