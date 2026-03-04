"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaDiscord,
} from "react-icons/fa";
import MagneticButton from "./MagneticButton";

const socials = [
  { href: "mailto:yusran.elakhsan@gmail.com", icon: <FaEnvelope />, label: "Email" },
  { href: "https://github.com/ucoonnnn", icon: <FaGithub />, label: "GitHub" },
  { href: "https://www.instagram.com/yusranrsn_/", icon: <FaInstagram />, label: "Instagram" },
  { href: "https://www.linkedin.com/in/yusran-rasendriya-35307928b/", icon: <FaLinkedin />, label: "LinkedIn" },
  { href: "https://discord.com/ucoonnnn", icon: <FaDiscord />, label: "Discord" },
];

function FloatingInput({ label, type = "text", name, placeholder, textarea }) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const Tag = textarea ? "textarea" : "input";

  return (
    <div className="relative">
      <motion.label
        animate={{
          top: focused || hasValue ? -10 : textarea ? 14 : 13,
          fontSize: focused || hasValue ? "11px" : "14px",
          color: focused ? "#0f172a" : "#94a3b8",
        }}
        transition={{ duration: 0.2 }}
        className="absolute left-4 pointer-events-none font-medium z-10 bg-white px-1"
      >
        {label}
      </motion.label>
      <Tag
        type={type}
        name={name}
        rows={textarea ? 4 : undefined}
        placeholder={focused ? placeholder : ""}
        required
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className={`
          w-full border-2 rounded-xl px-4 pt-5 pb-3 text-sm text-slate-800
          bg-white outline-none resize-none transition-all duration-200
          ${focused ? "border-slate-900 shadow-[0_0_0_4px_rgba(15,23,42,0.06)]" : "border-slate-200 hover:border-slate-300"}
        `}
      />
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative w-full py-20 md:py-24 px-6 md:px-16 flex justify-center overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-white/95" />

      <div className="relative z-10 w-full max-w-6xl">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
            <span className="text-xs uppercase tracking-[0.18em] text-slate-400">Contact</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            Get In Touch
          </h2>
        </motion.div>

        {/* MAIN CARD — dark left + form right */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden shadow-[0_32px_80px_-30px_rgba(15,23,42,0.35)] grid md:grid-cols-[1fr,1.2fr]"
        >
          {/* LEFT — dark panel */}
          <div className="relative bg-slate-950 px-8 py-10 md:px-12 md:py-14 flex flex-col justify-between gap-10 overflow-hidden">
            {/* decorative blobs */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-slate-600 blur-3xl"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.18, 0.08] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1.5 }}
              className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 rounded-full bg-slate-500 blur-3xl"
            />

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug">
                Let&apos;s build something<br />
                <span className="text-slate-400">great together.</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8 max-w-xs">
                Whether it&apos;s a project, an idea, or just a hello — my inbox is always open.
              </p>

              {/* EMAIL ROW */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 text-sm shrink-0">
                  <FaEnvelope />
                </div>
                <span className="text-slate-300 text-sm break-all">yusran.elakhsan@gmail.com</span>
              </div>

              {/* SOCIALS */}
              <div className="flex gap-3 flex-wrap">
                {socials.map((s) => (
                  <MagneticButton key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-slate-800 hover:bg-white text-slate-400 hover:text-slate-900 flex items-center justify-center text-sm transition-all duration-200"
                    >
                      {s.icon}
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </div>

            {/* bottom tag */}
            <p className="relative z-10 text-xs text-slate-600">Based in Indonesia · Open for collaboration</p>
          </div>

          {/* RIGHT — form */}
          <div className="bg-white px-8 py-10 md:px-12 md:py-14">
            <h3 className="text-xl font-semibold text-slate-900 mb-8">Send a Message</h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <FloatingInput label="Your Name" name="user_name" placeholder="John Doe" />
              <FloatingInput label="Email Address" type="email" name="user_email" placeholder="john@example.com" />
              <FloatingInput label="Message" name="message" placeholder="Tell me about your project..." textarea />

              <MagneticButton className="w-full">
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileTap={{ scale: 0.97 }}
                  className="w-full px-6 py-4 bg-slate-900 text-white rounded-xl font-semibold text-sm tracking-wide hover:bg-slate-800 transition disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending...
                    </>
                  ) : "Send Message →"}
                </motion.button>
              </MagneticButton>

              {status === "success" && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-green-600 text-center">
                  ✅ Message sent! I&apos;ll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-500 text-center">
                  ❌ Something went wrong. Please try again.
                </motion.p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
