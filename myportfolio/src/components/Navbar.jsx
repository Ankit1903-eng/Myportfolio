// src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" }, // ⬅️ added
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        solid ? "bg-[#0b0b0f]/80 backdrop-blur border-b border-white/10" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#home" className="text-2xl font-extrabold tracking-tight">
          Ankit<span className="text-purple-400">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-white/85 hover:text-white">
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold shadow-[0_0_18px_#7E22CE]"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggler */}
        <button
          aria-label="Toggle Menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-2xl"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0b0b0f]/95 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-white/85"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-xl bg-purple-600 font-semibold w-fit"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

