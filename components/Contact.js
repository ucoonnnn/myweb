"use client";

import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaDiscord,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 md:px-16 py-24 md:py-28 flex justify-center overflow-hidden"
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

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          {/* accent */}
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <span className="h-[2px] w-10 bg-slate-900 rounded-full" />
            <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Contact
            </span>
          </div>

          <h2
            className="text-3xl md:text-5xl font-extrabold
                       text-slate-900 mb-4 leading-tight tracking-tight"
          >
            Get In Touch
          </h2>

          <p
            className="text-slate-600 mb-6 max-w-md mx-auto md:mx-0
                       text-base md:text-lg leading-relaxed"
          >
            Feel free to reach out if you have questions, collaboration ideas,
            or just want to say hi.
          </p>

          <p className="text-slate-900 font-semibold mb-6">
            yusran.elakhsan@gmail.com
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-lg">
            {[
              {
                href: "mailto:yusran.elakhsan@gmail.com",
                icon: <FaEnvelope />,
              },
              {
                href: "https://github.com/ucoonnnn",
                icon: <FaGithub />,
              },
              {
                href: "https://www.instagram.com/yusranrsn_/",
                icon: <FaInstagram />,
              },
              {
                href: "https://www.linkedin.com/in/yusran-rasendriya-35307928b/",
                icon: <FaLinkedin />,
              },
              {
                href: "https://discord.com/ucoonnnn",
                icon: <FaDiscord />,
              },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="
                  w-10 h-10 rounded-full
                  bg-white border border-slate-200
                  flex items-center justify-center
                  text-slate-700
                  shadow-[0_6px_18px_-12px_rgba(15,23,42,0.35)]
                  hover:bg-slate-900 hover:text-white
                  transition-all duration-200
                  transform hover:-translate-y-0.5 hover:scale-105
                "
              >
                {item.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className="
            bg-white rounded-3xl
            border border-slate-200
            shadow-[0_24px_60px_-35px_rgba(15,23,42,0.4)]
            p-6 md:p-8
          "
        >
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-6">
            Send a Message
          </h3>

          <form className="space-y-4">
            <div>
              <label className="block text-sm text-slate-500 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="
                  w-full border border-slate-200
                  px-4 py-2.5 rounded-xl
                  text-sm md:text-base
                  bg-slate-50
                  focus:outline-none
                  focus:ring-2 focus:ring-slate-900
                  focus:border-transparent
                "
              />
            </div>

            <div>
              <label className="block text-sm text-slate-500 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                className="
                  w-full border border-slate-200
                  px-4 py-2.5 rounded-xl
                  text-sm md:text-base
                  bg-slate-50
                  focus:outline-none
                  focus:ring-2 focus:ring-slate-900
                  focus:border-transparent
                "
              />
            </div>

            <div>
              <label className="block text-sm text-slate-500 mb-1">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="
                  w-full border border-slate-200
                  px-4 py-2.5 rounded-xl
                  text-sm md:text-base
                  bg-slate-50 resize-none
                  focus:outline-none
                  focus:ring-2 focus:ring-slate-900
                  focus:border-transparent
                "
              />
            </div>

            <button
              type="submit"
              className="
                mt-2 w-full px-6 py-3.5
                bg-slate-900 text-white
                rounded-xl font-medium
                text-sm md:text-base
                hover:bg-slate-800
                transition
              "
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
