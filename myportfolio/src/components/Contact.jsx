export default function Contact(){
  return (
    <section id="contact" className="py-20">
      <div className="container grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold">Let’s work together</h2>
          <p className="text-white/70 mt-3">
            Building a product, internship opening, or collaboration for a reel? 
            Drop a message—I usually reply within a day.
          </p>
        </div>
        <form
          action="https://formspree.io/f/xknldzqn" method="POST"
          className="card p-6 space-y-4"
        >
          <input name="name" placeholder="Your name" className="w-full rounded-xl bg-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500"/>
          <input name="email" placeholder="Email" type="email" className="w-full rounded-xl bg-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500"/>
          <textarea name="message" placeholder="Message" rows="4" className="w-full rounded-xl bg-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-500"></textarea>
          <button className="btn-primary w-full">Send Message</button>
        </form>
      </div>
    </section>
  )
}
