"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    title: "Disnaker Bekasi Website",
    description:
      "An official public service website for the Department of Manpower of Bekasi Regency. Developed during my internship at Diskominfosantik, this website supports dynamic content management, public information dissemination, and an admin dashboard for internal operations.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "REST API",
    ],
    image: "/projects/disnaker.png",
  },
  {
    title: "Balitbang Bekasi Website",
    description:
      "An official website for the Research and Development Agency (Balitbang/Bapelitbangda) of Bekasi Regency. Built using React to present institutional information, research activities, agendas, and public documents with a clean and responsive user interface.",
    tags: [
      "React",
      "Tailwind CSS",
      "REST API",
      "Responsive Design",
      "Figma",
    ],
    image: "/projects/balitbang.png",
  },
  {
    title: "Personal Portfolio",
    description:
      "A personal portfolio website designed to showcase my profile, skills, and projects as an Informatics student and web developer. Built with a modern, elegant design and smooth animations for a professional presentation.",
    tags: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Design",
    ],
    image: "/projects/portfolio.png",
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

export default function AllProjectsPage() {
  return (
    <main
      className="relative min-h-screen px-6 md:px-16 py-24 md:py-28 overflow-hidden"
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
      <div className="pointer-events-none absolute inset-0
                   bg-gradient-to-b
                   from-white/90 via-white/60 to-white/95"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-6xl mx-auto"
      >
        {/* BACK BUTTON */}
        <motion.div variants={item} className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-900 text-sm font-medium
                       hover:text-slate-950 transition"
          >
            <span className="text-lg">←</span> Back to Home
          </Link>
        </motion.div>

        {/* HEADER */}
        <motion.header
          variants={item}
          className="mb-12 text-center md:text-left"
        >
          <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
            <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
            <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Projects
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3">
            Selected Projects
          </h1>

          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto md:mx-0">
            A selection of projects I have worked on, focusing on government
            websites and modern web applications.
          </p>
        </motion.header>

        {/* PROJECT LIST */}
        <motion.section variants={container} className="grid gap-6 md:gap-7">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={item}
              whileHover={{ y: -4 }}
              className="
                group bg-white
                border border-slate-200
                rounded-3xl
                shadow-[0_22px_50px_-35px_rgba(15,23,42,0.45)]
                px-6 md:px-8 py-6 md:py-7
                cursor-pointer transition-transform
              "
            >
              <div className="flex flex-col md:flex-row gap-5 md:gap-7">
                {/* IMAGE */}
                <div className="w-full md:w-48 lg:w-56">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-black/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="flex-1">
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-2">
                    {project.title}
                  </h2>

                  <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs md:text-[11px] px-3 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.section>
      </motion.div>
    </main>
  );
}
