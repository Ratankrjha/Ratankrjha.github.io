
import { nav, profile } from '../data/portfolio.js'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-5">

        {/* Main Footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 md:items-start">

          {/* Brand Section */}
          <div>
            <a href="#home" className="inline-block">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
                RATAN<span className="text-accent">.</span>
              </h2>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
              Building modern web experiences with React
              and developing scalable backend solutions
              with Java and Spring Boot.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              <span className="text-xs font-medium text-muted">
                Open to Software Engineering Opportunities
              </span>
            </div>
          </div>

          {/* Navigation & Social */}
          <div className="grid grid-cols-2 gap-8 md:justify-items-end">

            <div>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-ink">
                Explore
              </h3>

              <ul className="space-y-3">
                {nav.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-sm text-muted transition-all duration-200 hover:pl-1 hover:text-accent"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-ink">
                Connect
              </h3>

              <ul className="space-y-3">
                {profile.github && (
                  <li>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      GitHub ↗
                    </a>
                  </li>
                )}

                {profile.linkedin && (
                  <li>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-muted">
            © {currentYear} <span className="font-semibold text-ink">Ratan Jha</span>.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="group flex w-fit items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top
            <span className="transition-transform duration-200 group-hover:-translate-y-1">
              ↑
            </span>
          </a>

          <p className="text-xs text-muted">
            Crafted with care <span className="text-accent">♥</span> using React
          </p>

        </div>

      </div>
    </footer>
  )
}
