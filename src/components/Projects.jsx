
import useReveal from '../hooks/useReveal.js'
import { projects } from '../data/portfolio.js'

function Project({ project, number, featured }) {
  const { name, description, tech, image, github, live } = project
  const links = [['Live Demo', live], ['GitHub', github]].filter(([, href]) => href)

  return (
    <article className="border-t border-line pt-6">
      <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
        {image && (
          <div className="aspect-video overflow-hidden border border-line bg-panel">
            <img
              src={image}
              alt={`Screenshot of ${name}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>
        )}

        <div className="self-end">
          <p className="mb-3 font-mono text-xs text-muted">
            {String(number).padStart(2, '0')}
          </p>

          <h3 className="font-display text-3xl font-bold">
            {name}
          </h3>

          <p className="mt-3 leading-relaxed text-muted">
            {description}
          </p>

          <p className="mt-4 font-mono text-xs text-muted">
            {tech.join(' / ')}
          </p>

          {links.length > 0 && (
            <div className="mt-5 flex gap-6 text-sm">
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 underline decoration-accent underline-offset-8 hover:text-accent"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useReveal()

  return (
    <section id="projects">
      <div className="wrap">
        <h2 className="title">Projects</h2>

        <div
          ref={ref}
          className="reveal grid grid-cols-1 gap-y-14"
        >
          {projects.map((p, i) => (
            <Project
              key={p.name}
              project={p}
              number={i + 1}
              featured={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
