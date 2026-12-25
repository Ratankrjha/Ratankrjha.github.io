import useReveal from '../hooks/useReveal.js'
import { skills } from '../data/portfolio.js'

const iconMap = {
  'React.js': 'react/react-original',
  JavaScript: 'javascript/javascript-original',
  HTML5: 'html5/html5-original',
  CSS3: 'css3/css3-original',
  Bootstrap: 'bootstrap/bootstrap-original',
  Java: 'java/java-original',
  'Spring Boot': 'spring/spring-original',
  Hibernate: 'hibernate/hibernate-original',
  JPA: 'hibernate/hibernate-original',
  MySQL: 'mysql/mysql-original',
  MongoDB: 'mongodb/mongodb-original',
  Git: 'git/git-original',
  GitHub: 'github/github-original',
  Postman: 'postman/postman-original',
  'VS Code': 'vscode/vscode-original',
}

const learning = ['Spring Boot', 'Hibernate', 'JPA']

function TechItem({ name }) {
  const cleanName = name.replace(/\s*\(.*\)/, '').trim()
  const icon = iconMap[cleanName]

  return (
    <li className="group flex items-center gap-2 rounded-md border border-line px-3 py-2 transition-colors duration-300 hover:border-accent hover:bg-accent/5">
      {icon ? (
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}.svg`}
          alt=""
          loading="lazy"
          className={`h-6 w-6 shrink-0 transition-transform duration-300 group-hover:scale-110 ${cleanName === 'GitHub' ? 'invert' : ''}`}
        />
      ) : (
        <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[10px] font-bold text-accent">
          {cleanName === 'SQL' ? 'SQL' : 'API'}
        </span>
      )}
      <span className="text-sm font-medium text-ink">{cleanName}</span>
      {learning.includes(cleanName) && (
        <span className="ml-auto font-mono text-[10px] text-muted">learning</span>
      )}
    </li>
  )
}

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="border-y border-line bg-panel">
      <div ref={ref} className="reveal wrap">
        <div className="mb-8">
          <h2 className="title !mb-0">
            Technical <span className="text-accent">Expertise.</span>
          </h2>
          <p className="mt-2 text-sm text-muted">
            Technologies and tools I use to build modern applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, index) => (
            <article
              key={group.title}
              className="rounded-lg border border-line p-4 transition duration-300 hover:-translate-y-1 hover:border-accent/50"
            >
              <p className="mb-1 font-mono text-xs text-accent">0{index + 1}</p>
              <h3 className="mb-4 font-display text-lg font-bold text-ink">{group.title}</h3>
              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <TechItem key={skill} name={skill} />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}