import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Navbar from "../components/Navbar";
import profile from "../assets/profile.jpg";

export default function Home() {
  return (
    <div id="home" className="relative min-h-screen text-white">

      {/* Navbar */}
      <Navbar />

      {/* Backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-[#0A0118] to-[#020617]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#7E22CE_0%,transparent_60%)] opacity-30" />
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* HERO Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center pt-32 md:pt-40 pb-20">

        {/* Left Text */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Hi, I am <br />
            <span className="text-purple-300">Ankit Rawat</span>
          </h1>

          <h2 className="text-2xl font-semibold">
            I am a{" "}
            <span className="text-purple-400">
              <Typewriter
                words={["MERN Developer", "Frontend Engineer", "UI/UX Enthusiast"]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h2>

          <p className="text-white/75 max-w-xl leading-relaxed">
            Full-stack developer skilled in React, Node, Express & Tailwind.
            Passionate about clean UI & fast apps.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="/Ankit_Rawat_Resume.pdf"
              download
              className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-700 font-semibold shadow-[0_0_22px_#7E22CE]"
            >
              DOWNLOAD CV
            </a>

            <a
              href="https://github.com/Ankit1903-eng"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/ankitmyskill/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/10 hover:bg-white/20"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center md:justify-end">
          <div className="p-[6px] rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-[0_0_40px_#7E22CE]">
            <img
              src={profile}
              alt="Ankit Rawat"
              draggable={false}
              className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover object-top bg-white"
            />
          </div>
        </div>

      </section>
    </div>
  );
}
