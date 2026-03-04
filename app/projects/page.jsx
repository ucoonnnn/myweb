"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import TiltCard from "../../components/TiltCard";
import MagneticButton from "../../components/MagneticButton";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const projects = [
  {
    number: "01",
    title: "Disnaker Bekasi Website",
    description:
      "An official public service website for the Department of Manpower of Bekasi Regency. Developed during my internship at Diskominfosantik, supporting dynamic content management, public information dissemination, and an admin dashboard for internal operations.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API"],
    image: "/projects/disnaker.png",
  },
  {
    number: "02",
    title: "Balitbang Bekasi Website",
    description:
      "An official website for the Research and Development Agency (Balitbang/Bapelitbangda) of Bekasi Regency. Built using React to present institutional information, research activities, agendas, and public documents with a clean and responsive user interface.",
    tags: ["React", "Tailwind CSS", "REST API", "Responsive Design", "Figma"],
    image: "/projects/balitbang.png",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description:
      "A personal portfolio website designed to showcase my profile, skills, and projects as an Informatics student and web developer. Built with a modern, elegant design and smooth animations for a professional presentation.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Responsive Design"],
    image: "/projects/portfolio.png",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function AllProjectsPage() {
  return (
    <>
      <Navbar />
      <main
        className="relative min-h-screen px-6 md:px-16 pt-28 pb-24 overflow-hidden"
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
          animate="show"
          className="relative z-10 max-w-6xl mx-auto"
        >
          {/* BACK */}
          <motion.div variants={item} className="mb-8">
            <MagneticButton>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-900 transition"
              >
                ← Back to Home
              </Link>
            </MagneticButton>
          </motion.div>

          {/* HEADER */}
          <motion.div variants={item} className="mb-14 text-center md:text-left">
            <span className="inline-flex px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-500 mb-4">
              All Projects
            </span>

            {/* letter stagger heading */}
            <div className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-slate-900 mb-4 leading-tight overflow-hidden">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04 } } }}
                className="flex flex-wrap justify-center md:justify-start gap-x-[0.2em]"
              >
                {"Selected Projects".split(" ").map((word, wi) => (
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

            <motion.p variants={item} className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto md:mx-0">
              A selection of projects I have worked on, focusing on government websites and modern web applications.
            </motion.p>
          </motion.div>

          {/* PROJECT LIST */}
          <motion.div variants={container} className="grid gap-6 md:gap-7">
            {projects.map((project) => (
              <motion.div key={project.title} variants={item}>
                <TiltCard intensity={4}>
                  <div className="group bg-white border border-slate-100 rounded-3xl shadow-[0_22px_50px_-35px_rgba(15,23,42,0.3)] overflow-hidden hover:shadow-[0_30px_60px_-30px_rgba(15,23,42,0.4)] transition-shadow">
                    <div className="flex flex-col md:flex-row gap-0">
                      {/* IMAGE */}
                      <div className="w-full md:w-64 lg:w-72 shrink-0">
                        <div className="relative w-full h-52 md:h-full overflow-hidden bg-slate-100">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-900 text-xs font-bold tracking-widest px-2.5 py-1 rounded-full">
                            {project.number}
                          </div>
                        </div>
                      </div>

                      {/* CONTENT */}
                      <div className="flex-1 px-7 py-6 md:py-8 flex flex-col justify-between gap-4">
                        <div>
                          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-slate-700 transition-colors">
                            {project.title}
                          </h2>
                          <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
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
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
