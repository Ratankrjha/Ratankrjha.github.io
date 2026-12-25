import { profile } from '../data/portfolio.js'

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[3fr_1fr] md:py-16">
      <div>
        <p className="mb-6 font-mono text-sm text-accent">HELLO, I’M RATAN JHA</p>
        <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
          Building Digital Experiences with Clean Code.
        </h1>
        <p className="mt-8 max-w-xl leading-relaxed text-muted">
          Computer Science (Data Science) student focused on frontend development and learning Java full stack. I enjoy building practical applications and solving real problems through software.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href="#projects" className="bg-accent px-6 py-3 font-medium text-bg transition-opacity hover:opacity-85">Explore My Work</a>
          <a href="#contact" className="border border-line px-6 py-3 transition-colors hover:border-ink">Contact Me</a>
          <div className="flex gap-6 text-sm">
            <a href="/Ratan_Jha_Resume.pdf" target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-8 hover:decoration-accent">View Resume</a>
            <a href="/Ratan_Jha_Resume.pdf" download className="underline decoration-line underline-offset-8 hover:decoration-accent">Download Resume</a>
          </div>
        </div>
      </div>
      <aside className="self-end border-t border-line pt-6 text-sm">
        <p className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse" />
          Available for internship
        </p>
        <p className="mt-2 text-muted">Frontend Developer and Java Full Stack learner</p>
        <ul className="mt-6 space-y-2">
          {profile.github && <li><a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>}
          <li><a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className="hover:text-accent" href={`mailto:${profile.email}`}>Email</a></li>
        </ul>
      </aside>
    </section>
  )
}
