/* src/components/Projects.jsx */

const Tag = ({ children }) => (
  <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/10 text-[12px] font-medium">
    {children}
  </span>
);

// hides image if file not found; keeps layout clean
const SafeImg = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    className="w-full h-40 object-cover rounded-xl"
    loading="lazy"
    onError={(e) => (e.currentTarget.style.display = "none")}
  />
);

// single card
const ProjectCard = ({ p }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 sm:p-5 flex flex-col shadow-[0_20px_60px_rgba(126,34,206,0.15)] hover:translate-y-[-2px] transition">
    {/* Try to load a local screenshot from /public/projects; hidden if not found */}
    <SafeImg src={p.image} alt={p.title} />

    <div className="mt-4 flex-1">
      <h3 className="text-xl font-extrabold">{p.title}</h3>
      <p className="text-white/70 mt-2 text-sm leading-relaxed">{p.desc}</p>

      {p.tags?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </div>

    <div className="mt-5 flex gap-3">
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold shadow-[0_0_18px_#7E22CE]"
        >
          Live Demo
        </a>
      )}
      {p.src && (
        <a
          href={p.src}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl border border-white/20 hover:bg-white/10 font-semibold"
        >
          Source
        </a>
      )}
    </div>
  </div>
);

export default function Projects() {
  // Put optional screenshots in /public/projects/ with these filenames
  // (If not provided, the image element hides automatically and card still looks clean.)
  const projects = [
    {
      title: "Food Delivery Web App",
      desc:
        "Restaurant browsing, cart & checkout flow. Built for speed and clean UI.",
      tags: ["React", "Tailwind", "Node/Express (planned)", "Vercel"],
      live: "https://food-delivery-site-rose.vercel.app/",
      src: "", // add GitHub repo if you want
      image: "/projects/food-delivery.png",
    },
    {
      title: "Recipe Website",
      desc:
        "Beautiful recipe browsing with categories & responsive layout.",
      tags: ["HTML", "CSS", "Vanilla JS"],
      live: "https://recipe-website-wet5.vercel.app/",
      src: "",
      image: "/projects/recipe.png",
    },
    {
      title: "Quiz App",
      desc:
        "Interactive quiz with scoreboard and responsive UI.",
      tags: ["React", "Tailwind"],
      live: "https://quiz-app-delta-liart.vercel.app/",
      src: "",
      image: "/projects/quiz.png",
    },
    {
      title: "Study Befikar (EdTech UI)",
      desc:
        "LMS-style UI with dashboard, courses and responsive components.",
      tags: ["React", "Vite", "Tailwind"],
      live: "https://study-befikar-roan.vercel.app/",
      src: "",
      image: "/projects/study-befikar.png",
    },
    {
      title: "Flying Bird Game",
      desc:
        "Casual browser game—physics, collision and scoring in pure JS.",
      tags: ["HTML", "CSS", "JavaScript"],
      live: "https://ankit1903-eng.github.io/flying-bird/",
      src: "https://github.com/Ankit1903-eng/flying-bird",
      image: "/projects/flying-bird.png",
    },
    {
      title: "Eduverse — Gamified Learning",
      desc:
        "AI-assisted, gamified learning modules with badges & progress.",
      tags: ["React", "Vite", "Tailwind", "Firebase"],
      live: "https://eduverse-ebon.vercel.app/",
      src: "",
      image: "/projects/eduverse.png",
    },
  ];

  return (
    <section id="projects" className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24">
      <h2 className="text-center text-4xl md:text-5xl font-extrabold tracking-tight">
        Projects
        <span className="block h-1 w-24 md:w-32 bg-purple-500 mx-auto mt-3 rounded-full shadow-[0_0_20px_#7E22CE]" />
      </h2>

      <p className="text-center text-white/70 mt-4 max-w-3xl mx-auto">
        A selection of my recent work—deployed and ready to try.
      </p>

      <div className="mt-10 grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}
