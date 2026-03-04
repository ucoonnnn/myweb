import { FaGithub, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socials = [
  { href: "mailto:yusran.elakhsan@gmail.com", icon: <FaEnvelope />, label: "Email" },
  { href: "https://github.com/ucoonnnn", icon: <FaGithub />, label: "GitHub" },
  { href: "https://www.instagram.com/yusranrsn_/", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.linkedin.com/in/yusran-rasendriya-35307928b/", icon: <FaLinkedin />, label: "LinkedIn" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-400">
      <div className="max-w-6xl mx-auto px-6 md:px-16 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

        {/* BRAND */}
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Yusran</h2>
          <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
            Informatics student &amp; frontend developer crafting clean, modern web experiences.
          </p>
          {/* SOCIALS */}
          <div className="flex gap-3 mt-2 justify-center md:justify-start">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={s.label}
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all duration-200 text-sm"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* NAV LINKS */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">Navigation</h3>
          <ul className="space-y-2 items-center md:items-start flex flex-col">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">Get In Touch</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="mailto:yusran.elakhsan@gmail.com" className="hover:text-white transition-colors duration-200">
                yusran.elakhsan@gmail.com
              </a>
            </li>
            <li className="text-slate-500">Based in Indonesia</li>
            <li className="text-slate-500">Open for collaboration</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <span>© {new Date().getFullYear()} Yusran Rasendriya. All rights reserved.</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
