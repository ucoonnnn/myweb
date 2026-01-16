"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiUser,
  FiBookOpen,
  FiBriefcase,
  FiTarget,
  FiShield,
} from "react-icons/fi";

import { FaReact, FaNodeJs, FaJava, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiFigma,
  SiCanva,
  SiJavascript,
  SiAndroidstudio,
} from "react-icons/si";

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
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

/* ===== SKILL PILL ===== */
function SkillPill({ icon, label }) {
  return (
    <div
      className="
        inline-flex items-center gap-2 px-3.5 py-2
        rounded-xl bg-white
        border border-slate-200
        text-xs md:text-[13px] text-slate-600
        whitespace-nowrap
        shadow-[0_6px_18px_-12px_rgba(15,23,42,0.35)]
      "
    >
      <span className="text-base">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}

export default function AboutDetailPage() {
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
                      from-white/90 via-white/60 to-white/95" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-6xl mx-auto"
      >
        {/* BACK */}
        <motion.div variants={item} className="mb-6">
          <Link
            href="/#about"
            className="inline-flex items-center gap-2
                       text-sm font-medium text-slate-400
                       hover:text-slate-900 transition"
          >
            ← Back to Home
          </Link>
        </motion.div>

        {/* HEADER */}
        <motion.header variants={item} className="mb-12 text-center md:text-left">
          <span
            className="inline-flex px-3 py-1 rounded-full
                       bg-slate-100 text-xs font-medium
                       text-slate-500 mb-4"
          >
            Profile Overview
          </span>

          <h1
            className="text-3xl md:text-5xl font-extrabold
                       text-slate-900 mb-3 leading-tight tracking-tight"
          >
            More About Me
          </h1>

          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto md:mx-0">
            A closer look at my background, education, and experiences as an
            Informatics student and aspiring front-end developer.
          </p>
        </motion.header>

        {/* MAIN CARDS */}
        <motion.section
          variants={container}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-8"
        >
          {/* PERSONAL */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center">
                <FiUser />
              </div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-900">
                Personal Info
              </h2>
            </div>
            <ul className="space-y-1 text-sm md:text-[15px] text-slate-600">
              <li><span className="font-medium">Name:</span> Yusran Rasendriya</li>
              <li><span className="font-medium">Field:</span> Informatics, Frontend, Cybersecurity</li>
              <li><span className="font-medium">Location:</span> Indonesia</li>
              <li><span className="font-medium">Email:</span> yusran.elakhsan@gmail.com</li>
            </ul>
          </motion.div>

          {/* EDUCATION */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center">
                <FiBookOpen />
              </div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-900">
                Education
              </h2>
            </div>
            <p className="font-medium text-slate-700">
              President University – Informatics (S1)
            </p>
            <p className="text-slate-500 text-sm">2023 – Present</p>
            <p className="text-slate-500 text-sm mt-1">
              Focus on web development, data structures, and cybersecurity fundamentals.
            </p>
          </motion.div>

          {/* EXPERIENCE */}
          <motion.div variants={item} className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center">
                <FiBriefcase />
              </div>
              <h2 className="text-lg md:text-xl font-semibold text-slate-900">
                Experience
              </h2>
            </div>
            <p className="font-medium text-slate-700">
              Frontend & Web Dev Projects
            </p>
            <p className="text-slate-500 text-sm mb-2">
              Building responsive apps with React, Next.js, and Tailwind CSS.
            </p>
            <p className="font-medium text-slate-700">
              Organizational Involvement
            </p>
            <p className="text-slate-500 text-sm">
              Active in campus organizations and coordination roles.
            </p>
          </motion.div>
        </motion.section>

        {/* SKILLS */}
        <motion.section
          variants={item}
          className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm mb-8"
        >
          <h2 className="text-lg md:text-2xl font-semibold text-slate-900 mb-4">
            Skills & Tools
          </h2>

          <div className="w-full overflow-x-hidden">
            <motion.div
              className="flex gap-3 md:gap-4 min-w-max"
              animate={{ x: [0, -120, 0] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <SkillPill icon={<FaReact className="text-[#61DAFB]" />} label="React" />
              <SkillPill icon={<SiJavascript className="text-[#F7DF1E]" />} label="JavaScript" />
              <SkillPill icon={<FaHtml5 className="text-[#E34F26]" />} label="HTML" />
              <SkillPill icon={<FaCss3Alt className="text-[#1572B6]" />} label="CSS" />
              <SkillPill icon={<SiTailwindcss className="text-[#38BDF8]" />} label="TailwindCSS" />
              <SkillPill icon={<FaJava className="text-[#E11F1F]" />} label="Java" />
              <SkillPill icon={<FaNodeJs className="text-[#16A34A]" />} label="Node.js" />
              <SkillPill icon={<SiMongodb className="text-[#16A34A]" />} label="MongoDB" />
              <SkillPill icon={<SiMysql className="text-[#2563EB]" />} label="MySQL" />
              <SkillPill icon={<SiFigma className="text-[#F24E1E]" />} label="Figma" />
              <SkillPill icon={<VscCode className="text-[#007ACC]" />} label="VS Code" />
              <SkillPill icon={<FiShield className="text-sky-500" />} label="Cybersecurity" />
            </motion.div>
          </div>
        </motion.section>

        {/* GOAL */}
        <motion.section
          variants={item}
          className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center">
              <FiTarget />
            </div>
            <h2 className="text-lg md:text-xl font-semibold text-slate-900">
              What I&apos;m Looking For
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-4xl">
            I&apos;m currently looking for opportunities to grow as a front-end
            developer and learn more about real-world cybersecurity practices.
            I&apos;m open to internships, freelance projects, or collaborations
            where I can help build clean, modern, and secure web applications.
          </p>
        </motion.section>
      </motion.div>
    </main>
  );
}
