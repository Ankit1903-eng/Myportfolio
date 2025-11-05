/* src/components/Experience.jsx */

const Chip = ({ children }) => (
  <span className="px-3 py-1 rounded-xl bg-white/10 border border-white/10 text-[13px] font-medium">
    {children}
  </span>
);

const SafeLogo = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    className="w-12 h-12 rounded-xl object-contain bg-white p-1"
    onError={(e) => (e.currentTarget.style.display = "none")}
  />
);

const Card = ({ logo, role, company, period, bullets, skills, certHref }) => (
  <div className="relative pl-10">
    <div className="absolute left-[17px] top-0 bottom-0 w-[2px] bg-white/10" />
    <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_18px_#7E22CE]" />

    <div className="rounded-2xl border border-white/10 bg-[#0f172a]/70 backdrop-blur p-6 md:p-8 shadow-[0_20px_60px_rgba(126,34,206,.15)]">
      <div className="flex items-start gap-4">
        {logo && <SafeLogo src={logo} alt={company} />}
        <div className="flex-1">
          <h3 className="text-2xl font-extrabold">{role}</h3>
          <p className="text-white/80 font-semibold">{company}</p>
          <p className="text-white/60 text-sm">{period}</p>
        </div>

        {certHref && (
          <a
            href={certHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm font-semibold shadow-[0_0_16px_#7E22CE]"
          >
            View Certificate
          </a>
        )}
      </div>

      <ul className="mt-5 space-y-2 text-white/85 leading-relaxed">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-purple-400 mt-[6px]">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {skills.length > 0 && (
        <>
          <p className="mt-5 font-semibold">Skills used:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </>
      )}
    </div>
  </div>
);

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24">
      <h2 className="text-center text-4xl md:text-5xl font-extrabold tracking-tight">
        EXPERIENCE
        <span className="block h-1 w-24 md:w-32 bg-purple-500 mx-auto mt-3 rounded-full shadow-[0_0_20px_#7E22CE]" />
      </h2>
      <p className="text-center text-white/70 mt-4 max-w-3xl mx-auto">
        A collection of my work & internship experience.
      </p>

      <div className="mt-12 space-y-10">
        {/* ✅ Proxenix Internship */}
        <Card
          logo="/logos/proxenix.jpg"
          role="Web Development Intern"
          company="Proxenix (Remote)"
          period="May 2025 – Jul 2025"
          bullets={[
            "Built an e-commerce platform using React.js & Node.js.",
            "Improved UI performance & responsiveness.",
            "Collaborated in Agile sprints & delivered features on time."
          ]}
          skills={["React", "Node.js", "Express", "REST APIs", "Tailwind", "MongoDB"]}
          certHref="/certificates/proxenix internship certificate.pdf"
        />

        {/* ✅ Jayadhi Internship */}
      <Card
  logo="/logos/jayadhi.png"
  role="Frontend Developer Intern"
  company="Jayadhi Ltd (Remote, UK)"
  period="Jun 2025 – Jul 2025"
  bullets={[
    "Developed Eduverse — a gamified AI-powered learning platform using React & Tailwind.",
    "Built student dashboards, progress reports, and gamification features (badges, XP, levels).",
    "Implemented AI chatbot UI for interactive learning experience.",
    "Integrated Firebase Auth & Firestore for secure login and real-time data storage.",
    "Optimized UI/UX for mobile & web with animations and performance tuning.",
  ]}
  skills={[
    "React.js",
    "Vite",
    "Tailwind CSS",
    "Firebase Auth",
    "Firestore",
    "Framer Motion",
    "Responsive UI",
    "Gamification Systems",
    "AI Chat UI",
    "REST APIs",
  ]}
  certHref="/certificates/jayadhi internship certificate.pdf"
/>

      </div>
    </section>
  );
}

