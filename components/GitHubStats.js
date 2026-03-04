"use client";

import { useEffect, useState } from "react";

export default function GitHubStats() {
    const username = "ucoonnnn";
    const [stats, setStats] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const [userRes, repoRes] = await Promise.all([
                    fetch(`https://api.github.com/users/${username}`),
                    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
                ]);
                const userData = await userRes.json();
                const repoData = await repoRes.json();
                setStats(userData);
                setRepos(Array.isArray(repoData) ? repoData : []);
            } catch {
                setStats(null);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    return (
        <section
            id="github"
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

            <div className="relative z-10 w-full max-w-6xl">
                {/* HEADER */}
                <div className="flex items-center gap-3 mb-4">
                    <span className="h-[2px] w-10 bg-slate-900 dark:bg-white rounded-full" />
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">GitHub</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight tracking-tight">
                    GitHub Stats
                </h2>
                <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-xl">
                    A live snapshot of my GitHub activity and recent repositories.
                </p>

                {loading ? (
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Loading GitHub data...
                    </div>
                ) : (
                    <>
                        {/* STATS CARDS */}
                        {stats && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                                {[
                                    { label: "Public Repos", value: stats.public_repos },
                                    { label: "Followers", value: stats.followers },
                                    { label: "Following", value: stats.following },
                                    { label: "Gists", value: stats.public_gists },
                                ].map((s) => (
                                    <div
                                        key={s.label}
                                        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 px-6 py-5 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.2)] text-center"
                                    >
                                        <div className="text-3xl font-extrabold text-slate-900 dark:text-white mb-1">
                                            {s.value}
                                        </div>
                                        <div className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* RECENT REPOS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {repos.map((repo) => (
                                <a
                                    key={repo.id}
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 px-6 py-5 shadow-[0_12px_30px_-20px_rgba(15,23,42,0.15)] hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.3)] transition-all hover:-translate-y-1 flex flex-col gap-2"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-semibold text-slate-900 dark:text-white text-sm md:text-base group-hover:underline truncate">
                                            {repo.name}
                                        </span>
                                        <span className="text-slate-300 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors shrink-0">
                                            →
                                        </span>
                                    </div>
                                    {repo.description && (
                                        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                                            {repo.description}
                                        </p>
                                    )}
                                    <div className="flex items-center gap-4 text-xs text-slate-400 dark:text-slate-500 mt-1">
                                        {repo.language && <span>🔵 {repo.language}</span>}
                                        <span>⭐ {repo.stargazers_count}</span>
                                        <span>🍴 {repo.forks_count}</span>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* LINK TO GITHUB */}
                        <div className="mt-8 flex justify-center md:justify-start">
                            <a
                                href={`https://github.com/${username}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-7 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-medium text-sm md:text-base hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow-md"
                            >
                                View GitHub Profile →
                            </a>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}
