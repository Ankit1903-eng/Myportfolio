/* src/components/Skills.jsx */
const Card = ({ title, items }) => (
  <div className="card rounded-2xl border border-white/10 bg-white/5/ [background:rgba(17,24,39,0.6)] backdrop-blur p-6 sm:p-8 shadow-[0_20px_60px_rgba(126,34,206,0.15)]">
    <h3 className="text-2xl font-extrabold text-white mb-6 text-center">{title}</h3>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
      {items.map((s) => (
        <div
          key={s.name}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0f172a]/60 px-3 py-2 sm:px-4 sm:py-3 shadow-inner"
          title={s.name}
        >
          <img
            src={s.icon}
            alt={s.name}
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
            loading="lazy"
          />
            <span className="text-white/90 text-sm sm:text-[15px] font-semibold">{s.name}</span>
        </div>
      ))}
    </div>
  </div>
);

export default function Skills() {
  // icons via simpleicons CDN (SVG), zero install
  const si = (k, color) => `https://cdn.simpleicons.org/${k}/${color ?? "FFFFFF"}`;

  const FRONTEND = [
    { name: "HTML", icon: si("html5","E34F26") },
    { name: "CSS", icon: si("css3","1572B6") },
    { name: "Sass", icon: si("sass","CC6699") },
    { name: "JavaScript", icon: si("javascript","F7DF1E") },
    { name: "React", icon: si("react","61DAFB") },
    { name: "Next.js", icon: si("nextdotjs") },
    { name: "Redux", icon: si("redux","764ABC") },
    { name: "Tailwind CSS", icon: si("tailwindcss","06B6D4") },
    { name: "Bootstrap", icon: si("bootstrap","7952B3") },
    { name: "GSAP", icon: si("greensock","88CE02") },
    { name: "Material UI", icon: si("mui","007FFF") },
    { name: "Framer Motion", icon: si("framer","0055FF") },
  ];

  const BACKEND = [
    { name: "Node.js", icon: si("nodedotjs","339933") },
    { name: "Express", icon: si("express","FFFFFF") },
    { name: "MongoDB", icon: si("mongodb","47A248") },
    { name: "MySQL", icon: si("mysql","4479A1") },
    { name: "PostgreSQL", icon: si("postgresql","4169E1") },
    { name: "Firebase", icon: si("firebase","FFCA28") },
    { name: "REST APIs", icon: si("swagger","85EA2D") },
    { name: "Prisma", icon: si("prisma") },
  ];

  const LANGUAGES = [
    { name: "C", icon: si("c","A8B9CC") },
    { name: "C++", icon: si("cplusplus","00599C") },
    { name: "Java", icon: si("openjdk","F0931C") },
    { name: "Python", icon: si("python","3776AB") },
    { name: "TypeScript", icon: si("typescript","3178C6") },
  ];

  const TOOLS = [
    { name: "Git", icon: si("git","F05032") },
    { name: "GitHub", icon: si("github") },
    { name: "VS Code", icon: si("visualstudiocode","007ACC") },
    { name: "Postman", icon: si("postman","FF6C37") },
    { name: "Vercel", icon: si("vercel") },
    { name: "Netlify", icon: si("netlify","00C7B7") },
    { name: "Figma", icon: si("figma","F24E1E") },
    { name: "MongoDB Compass", icon: si("mongodb","47A248") },
  ];

  return (
    <section id="skills" className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24">
      <h2 className="text-center text-4xl md:text-5xl font-extrabold tracking-tight">
        <span className="relative inline-block">
          <span className="relative z-10">SKILLS</span>
          <span className="block h-1 w-24 md:w-32 bg-purple-500 mx-auto mt-3 rounded-full shadow-[0_0_20px_#7E22CE]"></span>
        </span>
      </h2>

      <p className="text-center text-white/70 mt-4 max-w-3xl mx-auto">
        A collection of my technical skills and tools used across real projects.
      </p>

      <div className="mt-10 grid gap-6 md:gap-8 md:grid-cols-2">
        <Card title="Frontend" items={FRONTEND} />
        <Card title="Backend" items={BACKEND} />
        <Card title="Languages" items={LANGUAGES} />
        <Card title="Tools" items={TOOLS} />
      </div>
    </section>
  );
}
