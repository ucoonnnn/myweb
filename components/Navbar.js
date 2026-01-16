"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Projects", "Contact"];

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50 transition-colors duration-300
        ${open ? "bg-gray-100" : "bg-white"}
        shadow-sm
      `}
    >
      <div className="flex justify-between items-center px-5 md:px-16 py-4">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-[#1F2A3A] tracking-wide">
          Yusran
        </h1>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="
                relative text-[#64748B] hover:text-[#1F2A3A]
                transition-colors duration-200
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:bg-[#1F2A3A]
                after:transition-all after:duration-300
                hover:after:w-full
              "
            >
              {link}
            </a>
          ))}
        </div>

        {/* HAMBURGER */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-[#1F2A3A] text-[28px] active:scale-90 transition"
        >
          ☰
        </button>
      </div>

      {/* OVERLAY */}
      <div
        className={`
          fixed inset-0 bg-black/40 md:hidden transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setOpen(false)}
      />

      {/* SIDE MENU */}
      <div
        className={`
          fixed top-0 right-0 h-full w-64 bg-white shadow-xl md:hidden
          transform transition-all duration-500
          ${open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
        `}
        style={{
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* MENU HEADER */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <span className="font-semibold text-[#1F2A3A] text-[17px]">
            Menu
          </span>
          <button
            onClick={() => setOpen(false)}
            className="text-[#1F2A3A] text-2xl hover:opacity-70 transition"
          >
            ✕
          </button>
        </div>

        {/* MOBILE LINKS */}
        <div className="flex flex-col mt-3 px-3">
          {links.map((link, idx) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={`
                relative py-3 px-3 text-[16px] text-[#475569]
                transition-all duration-300
                hover:text-[#1F2A3A]
                after:absolute after:left-3 after:bottom-2
                after:h-[2px] after:w-0 after:bg-[#1F2A3A]
                after:transition-all after:duration-300
                hover:after:w-10
                ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}
              `}
              style={{
                transitionDelay: open ? `${idx * 80}ms` : "0ms",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
