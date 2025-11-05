export default function About(){
  return (
    <section id="about" className="py-20">
      <div className="container grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold">About Me</h2>
          <p className="text-white/75 leading-relaxed">
  I'm <span className="font-semibold text-purple-300">Ankit Rawat</span>, a B.Tech IT student at 
  GCET (AKTU, 2026) and a developer who learns by building real projects.
  <br /><br />
  I've created and deployed projects like a 
  Food Delivery Platform, Eduverse gamified learning modules,  
  Recipe Finder, Quiz Platform, and a Flying Bird game.
  <br /><br />
  I focus on clean UI, performance, and turning ideas into real usable products. 
  I love contributing to internships, hackathons, and startup-style projects. 
  Always learning. Always building 🚀
</p>

        </div>
        <ul className="grid sm:grid-cols-2 gap-4">
          {[
            ["Experience", "Frontend • Full-stack intern roles"],
            ["Strengths", "Clean UI, fast iterations, ownership"],
            ["Looking for", "SDE/Frontend Internship • 2025"],
            ["Location", "NCR / Remote"],
          ].map(([t,s],i)=>(
            <li key={i} className="card p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="text-white/70">{s}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
