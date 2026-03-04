"use client";

import { motion } from "framer-motion";

const posts = [
    {
        title: "Getting Started with Next.js 14",
        excerpt:
            "Exploring the new App Router in Next.js 14, server components, and how they change the way we think about building React applications.",
        date: "Feb 2025",
        readTime: "5 min read",
        tags: ["Next.js", "React"],
        emoji: "🚀",
    },
    {
        title: "Web Security Basics Every Developer Should Know",
        excerpt:
            "A quick overview of common web vulnerabilities — XSS, CSRF, SQL Injection — and how to protect your applications from them.",
        date: "Jan 2025",
        readTime: "7 min read",
        tags: ["Security", "Web Dev"],
        emoji: "🔐",
    },
    {
        title: "Building a Clean UI with Tailwind CSS",
        excerpt:
            "Tips and patterns I've picked up while using Tailwind CSS to build modern, responsive, and consistent user interfaces.",
        date: "Dec 2024",
        readTime: "4 min read",
        tags: ["Tailwind CSS", "Design"],
        emoji: "🎨",
    },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};
const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function Blog() {
    return (
        <section
            id="blog"
            className="relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden"
            style={{
                background: `
          radial-gradient(900px 480px at 50% -10%, rgba(190, 205, 225, 0.35), transparent 60%),
          radial-gradient(800px 500px at 15% 35%, rgba(215, 225, 240, 0.30), transparent 65%),
          #ffffff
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
                {/* HEADER */}
                <motion.div variants={item} className="flex items-center gap-3 mb-4">
                    <span className="h-[2px] w-10 bg-slate-900 dark:bg-white rounded-full" />
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Blog</span>
                </motion.div>

                <motion.h2
                    variants={item}
                    className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight tracking-tight"
                >
                    Articles
                </motion.h2>
                <motion.p
                    variants={item}
                    className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-xl"
                >
                    Thoughts, learnings, and notes on web development and cybersecurity.
                </motion.p>

                {/* GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <motion.article
                            key={post.title}
                            variants={item}
                            whileHover={{ y: -5 }}
                            className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 px-6 py-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.2)] cursor-pointer flex flex-col gap-4 transition-shadow hover:shadow-[0_24px_50px_-25px_rgba(15,23,42,0.3)]"
                        >
                            <div className="text-3xl">{post.emoji}</div>

                            <div>
                                <h3 className="text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors leading-snug">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {post.excerpt}
                                </p>
                            </div>

                            <div className="mt-auto flex items-center justify-between">
                                <div className="flex gap-1.5 flex-wrap">
                                    {post.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap ml-2">
                                    {post.readTime}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700 pt-3">
                                <span>{post.date}</span>
                                <span className="text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                    Read more →
                                </span>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
