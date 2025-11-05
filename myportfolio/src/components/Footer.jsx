export default function Footer(){
  return (
    <footer className="py-10 border-t border-white/10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-3 text-white/60">
        <p>© {new Date().getFullYear()} Ankit Rawat</p>
        <p>Built with React + Tailwind • Deployed on Vercel</p>
      </div>
    </footer>
  )
}
