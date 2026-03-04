"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiUser, FiBookOpen, FiBriefcase, FiTarget, FiShield,
} from "react-icons/fi";
import { FaReact, FaNodeJs, FaJava, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import {
  SiTailwindcss, SiMongodb, SiMysql, SiFigma, SiCanva,
  SiJavascript, SiAndroidstudio,
} from "react-icons/si";
import TiltCard from "../../components/TiltCard";
import MagneticButton from "../../components/MagneticButton";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

/* ===== VARIANTS ===== */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const slideLeft = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

/* ===== SKILL PILL ===== */
function SkillPill({ icon, label }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs md:text-[13px] text-slate-600 whitespace-nowrap shadow-[0_6px_18px_-12px_rgba(15,23,42,0.35)]">
      <span className="text-base">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}

const infoCards = [
  {
    icon: <FiUser />,
    title: "Personal Info",
    content: [
      { label: "Name", value: "Yusran Rasendriya" },
      { label: "Field", value: "Informatics, Frontend, Cybersecurity" },
      { label: "Location", value: "Indonesia" },
      { label: "Email", value: "yusran.elakhsan@gmail.com" },
    ],
  },
  {
    icon: <FiBookOpen />,
    title: "Education",
    body: (
      <>
        <p className="font-medium text-slate-700">President University – Informatics (S1)</p>
        <p className="text-slate-500 text-sm mt-1">2022 – Present</p>
        <p className="text-slate-500 text-sm mt-2">Focus on web development, data structures, and cybersecurity fundamentals.</p>
      </>
    ),
  },
  {
    icon: <FiBriefcase />,
    title: "Experience",
    body: (
      <>
        <p className="font-medium text-slate-700">Frontend Developer Intern</p>
        <p className="text-slate-500 text-sm mb-3">Diskominfosantik & Bapelitbangda Bekasi · 2024</p>
        <p className="font-medium text-slate-700">Personal Projects</p>
        <p className="text-slate-500 text-sm">Building responsive apps with React, Next.js, and Tailwind CSS.</p>
      </>
    ),
  },
];

export default function AboutDetailPage() {
  return (
    <>
      <Navbar />
      <main
        className="relative min-h-screen px-6 md:px-16 pt-28 pb-20 overflow-hidden"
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
          {/* BACK LINK */}
          <motion.div variants={slideLeft} className="mb-8">
            <MagneticButton>
              <Link
                href="/#about"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-900 transition"
              >
                ← Back to Home
              </Link>
            </MagneticButton>
          </motion.div>

          {/* HEADER */}
          <motion.header variants={item} className="mb-14 text-center md:text-left">
            <motion.span
              variants={item}
              className="inline-flex px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-500 mb-4"
            >
              Profile Overview
            </motion.span>

            {/* Letter stagger heading */}
            <div className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-slate-900 mb-4 leading-tight overflow-hidden">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04 } } }}
                className="flex flex-wrap justify-center md:justify-start gap-x-[0.2em]"
              >
                {"More About Me".split(" ").map((word, wi) => (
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

            <motion.p variants={item} className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              A closer look at my background, education, and experiences as an
              Informatics student and aspiring front-end developer.
            </motion.p>
          </motion.header>

          {/* INFO CARDS with TiltCard */}
          <motion.section variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-8">
            {infoCards.map((card) => (
              <motion.div key={card.title} variants={item}>
                <TiltCard className="h-full">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.2)] h-full">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm">
                        {card.icon}
                      </div>
                      <h2 className="text-lg font-semibold text-slate-900">{card.title}</h2>
                    </div>
                    {card.content ? (
                      <ul className="space-y-2 text-sm md:text-[15px] text-slate-600">
                        {card.content.map((r) => (
                          <li key={r.label}>
                            <span className="font-medium text-slate-800">{r.label}: </span>
                            {r.value}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="text-sm md:text-[15px] text-slate-600">{card.body}</div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.section>

          {/* SKILLS — scrolling marquee */}
          <motion.section
            variants={item}
            className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.2)] mb-8 overflow-hidden"
          >
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 mb-6">Skills &amp; Tools</h2>
            <div className="w-full overflow-x-hidden">
              <motion.div
                className="flex gap-3 md:gap-4 min-w-max"
                animate={{ x: [0, -800, 0] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              >
                {[
                  { icon: <FaReact className="text-[#61DAFB]" />, label: "React" },
                  { icon: <SiJavascript className="text-[#F7DF1E]" />, label: "JavaScript" },
                  { icon: <FaHtml5 className="text-[#E34F26]" />, label: "HTML" },
                  { icon: <FaCss3Alt className="text-[#1572B6]" />, label: "CSS" },
                  { icon: <SiTailwindcss className="text-[#38BDF8]" />, label: "TailwindCSS" },
                  { icon: <FaJava className="text-[#E11F1F]" />, label: "Java" },
                  { icon: <FaNodeJs className="text-[#16A34A]" />, label: "Node.js" },
                  { icon: <SiMongodb className="text-[#16A34A]" />, label: "MongoDB" },
                  { icon: <SiMysql className="text-[#2563EB]" />, label: "MySQL" },
                  { icon: <SiFigma className="text-[#F24E1E]" />, label: "Figma" },
                  { icon: <VscCode className="text-[#007ACC]" />, label: "VS Code" },
                  { icon: <FiShield className="text-sky-500" />, label: "Cybersecurity" },
                  // repeat for seamless loop
                  { icon: <FaReact className="text-[#61DAFB]" />, label: "React" },
                  { icon: <SiJavascript className="text-[#F7DF1E]" />, label: "JavaScript" },
                  { icon: <FaHtml5 className="text-[#E34F26]" />, label: "HTML" },
                  { icon: <FaCss3Alt className="text-[#1572B6]" />, label: "CSS" },
                  { icon: <SiTailwindcss className="text-[#38BDF8]" />, label: "TailwindCSS" },
                  { icon: <FaNodeJs className="text-[#16A34A]" />, label: "Node.js" },
                ].map((s, i) => <SkillPill key={i} icon={s.icon} label={s.label} />)}
              </motion.div>
            </div>
          </motion.section>

          {/* GOAL */}
          <motion.section variants={item} className="mb-0">
            <TiltCard>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.2)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center text-sm">
                    <FiTarget />
                  </div>
                  <h2 className="text-lg md:text-xl font-semibold text-slate-900">What I&apos;m Looking For</h2>
                </div>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-4xl">
                  I&apos;m currently looking for opportunities to grow as a front-end
                  developer and learn more about real-world cybersecurity practices.
                  I&apos;m open to internships, freelance projects, or collaborations
                  where I can help build clean, modern, and secure web applications.
                </p>
                <div className="mt-6">
                  <MagneticButton>
                    <Link
                      href="/#contact"
                      className="inline-block px-7 py-3 bg-slate-900 text-white text-sm md:text-base font-medium rounded-xl hover:bg-slate-800 transition shadow-md"
                    >
                      Get In Touch →
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          </motion.section>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
