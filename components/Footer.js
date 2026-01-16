export default function Footer() {
  return (
    <footer
      className="relative w-full mt-20 overflow-hidden"
      style={{
        background: `
          radial-gradient(
            800px 300px at 50% 0%,
            rgba(255,255,255,0.06),
            transparent 60%
          ),
          #0f172a
        `,
      }}
    >
      {/* soft overlay */}
      <div className="pointer-events-none absolute inset-0
                      bg-gradient-to-b
                      from-slate-900/80 via-slate-900/95 to-slate-900" />

      <div
        className="relative z-10 max-w-6xl mx-auto px-6
                   py-10 flex flex-col items-center gap-3 text-center"
      >
        {/* NAME */}
        <p className="text-sm md:text-base font-medium text-slate-100">
          © {new Date().getFullYear()} Yusran Rasendriya
        </p>

        {/* SUBTEXT */}
        <p className="text-xs md:text-sm text-slate-400">
          Built with Next.js & Tailwind CSS · Designed & Developed by Yusran
        </p>
      </div>
    </footer>
  );
}
