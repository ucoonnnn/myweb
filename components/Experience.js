"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Cybersecurity Intern — Penetration Tester",
        company: "PT Finix Seven Aurum, Yogyakarta",
        period: "2026",
        description:
            "Performed penetration testing and vulnerability assessments on web applications and internal systems. Identified security weaknesses, documented findings, and provided remediation recommendations to improve overall security posture.",
        tags: ["Penetration Testing", "Web Security", "Cybersecurity", "Vulnerability Assessment"],
    },
    {
        role: "Frontend Developer Intern",
        company: "Diskominfosantik & Bapelitbangda Bekasi",
        period: "2025",
        description:
            "Developed two official government websites: the Disnaker Bekasi website using the MERN Stack and the Balitbang Bekasi website using React. Built dynamic CMS, admin dashboards, and responsive institutional profile pages.",
        tags: ["MERN Stack", "React", "Node.js", "Tailwind CSS", "REST API"],
    },
    {
        role: "Informatics Student",
        company: "President University",
        period: "2023 – Present",
        description:
            "Studying Informatics with a focus on web development, and cybersecurity. Actively learning modern web technologies and building real-world projects.",
        tags: ["Informatics", "Web Dev", "Cybersecurity"],
    },
];


const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Experience() {
    return (
        <section
            id="experience"
            className="dot-grid relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden"
            style={{
                background: `
          radial-gradient(ellipse 800px 400px at 50% 0%, rgba(196,181,253,0.1), transparent 60%),
          radial-gradient(ellipse 600px 400px at 10% 80%, rgba(165,180,252,0.08), transparent 60%),
          #f8fafc
        `,
            }}
        >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white/95" />

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="relative z-10 w-full max-w-6xl"
            >
                <motion.div variants={item} className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Experience</span>
                </motion.div>

                <motion.h2
                    variants={item}
                    className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight text-center md:text-left"
                >
                    My Journey
                </motion.h2>
                <motion.p
                    variants={item}
                    className="text-base md:text-lg text-slate-600 mb-12 max-w-xl text-center md:text-left mx-auto md:mx-0"
                >
                    Education and professional experience that shaped my skills.
                </motion.p>

                <div className="relative">
                    <div className="absolute left-4 top-2 bottom-2 w-[2px] bg-slate-200 hidden md:block" />
                    <div className="space-y-8">
                        {experiences.map((exp, idx) => (
                            <motion.div key={idx} variants={item} className="relative md:pl-14">
                                <div className="hidden md:flex absolute left-0 top-5 w-8 h-8 rounded-full bg-slate-900 items-center justify-center shadow-md">
                                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                                </div>

                                <motion.div
                                    whileHover={{ y: -3 }}
                                    className="bg-white rounded-2xl border border-slate-100 px-6 md:px-8 py-5 md:py-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.25)]"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
                                        <h3 className="text-lg font-semibold text-slate-900">{exp.role}</h3>
                                        <span className="text-xs text-slate-400 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full w-fit">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-500 mb-3">{exp.company}</p>
                                    <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-4">{exp.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {exp.tags.map((tag) => (
                                            <span key={tag} className="text-xs px-3 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
