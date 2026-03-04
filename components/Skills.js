"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const skillGroups = [
    {
        category: "Frontend",
        skills: [
            { name: "React", level: 90 },
            { name: "Next.js", level: 85 },
            { name: "Tailwind CSS", level: 88 },
            { name: "JavaScript", level: 87 },
            { name: "HTML & CSS", level: 95 },
        ],
    },
    {
        category: "Backend",
        skills: [
            { name: "Node.js", level: 78 },
            { name: "Express.js", level: 75 },
            { name: "MongoDB", level: 72 },
            { name: "REST API", level: 82 },
        ],
    },
    {
        category: "Tools & Others",
        skills: [
            { name: "Git & GitHub", level: 88 },
            { name: "Figma", level: 70 },
            { name: "Linux", level: 65 },
            { name: "Cybersecurity Basics", level: 60 },
        ],
    },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
};
const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Skills() {
    return (
        <section
            id="skills"
            className="dot-grid relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden"
            style={{
                background: `
          radial-gradient(ellipse 800px 400px at 50% 0%, rgba(165,180,252,0.1), transparent 60%),
          radial-gradient(ellipse 600px 400px at 90% 80%, rgba(94,234,212,0.08), transparent 60%),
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
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Skills</span>
                </motion.div>

                <motion.h2
                    variants={item}
                    className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-3 leading-tight tracking-tight text-center md:text-left"
                >
                    Tech Stack
                </motion.h2>
                <motion.p
                    variants={item}
                    className="text-base md:text-lg text-slate-600 mb-12 max-w-xl text-center md:text-left mx-auto md:mx-0"
                >
                    Technologies and tools I work with on a daily basis.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillGroups.map((group) => (
                        <TiltCard key={group.category}>
                            <div className="bg-white rounded-2xl border border-slate-100 px-7 py-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.2)] h-full">
                                <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-5 font-semibold">
                                    {group.category}
                                </h3>
                                <div className="space-y-4">
                                    {group.skills.map((skill) => (
                                        <div key={skill.name}>
                                            <div className="flex justify-between mb-1.5">
                                                <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                                                <span className="text-xs text-slate-400">{skill.level}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                                                    className="h-full bg-slate-900 rounded-full"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
