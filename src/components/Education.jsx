
import useReveal from '../hooks/useReveal.js'

const education = [
  {
    period: '2024 — 2028',
    level: 'UNDERGRADUATE',
    degree: 'B.Tech in Computer Science Engineering',
    specialization: 'Data Science',
    institution: 'Malla Reddy College of Engineering and Technology',
    location: 'Hyderabad, Telangana',
    score: '8.73',
    scoreLabel: 'CGPA',
    current: true,
    status: 'Currently Pursuing',
  },
  {
    period: '2021 — 2023',
    level: 'HIGHER SECONDARY',
    degree: 'Intermediate (12th)',
    specialization: 'BSEB',
    institution: 'M.L.T College',
    location: 'Bihar',
    score: '76.8%',
    scoreLabel: 'Percentage',
    current: false,
  },
  {
    period: '2020 — 2021',
    level: 'SECONDARY',
    degree: 'Matriculation (10th)',
    specialization: 'BSEB',
    institution: 'Bihar School Examination Board',
    location: 'Bihar',
    score: '90.4%',
    scoreLabel: 'Percentage',
    current: false,
  },
]

export default function Education() {
  const ref = useReveal()

  return (
    <section
  id="education"
  className="border-y border-line bg-panel pt-8 pb-24 sm:pt-10 sm:pb-28"
>
    
      <div ref={ref} className="reveal wrap">

        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            03 / Academic Background
          </p>

          <h2 className="title">
            Education <span className="text-accent">&</span> Journey
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted">
            My academic journey, milestones and the foundation
            behind my technical learning.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative ml-2 space-y-6 sm:ml-4">

          {/* Timeline Line */}
          <div className="absolute bottom-10 left-[7px] top-4 w-px bg-line" />

          {education.map((item, index) => (
            <article
              key={item.period}
              className="group relative pl-9 sm:pl-12"
            >

              {/* Timeline Dot */}
              <span
                className={`absolute left-0 top-7 z-10 h-4 w-4 rounded-full border-[3px] border-panel transition-all duration-300 ${
                  item.current
                    ? 'bg-accent ring-4 ring-accent/10'
                    : 'bg-muted/50 group-hover:bg-accent'
                }`}
              />

              {/* Education Card */}
              <div className="rounded-xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-black/5 sm:p-7">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

                  {/* Details */}
                  <div className="min-w-0 flex-1">

                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs text-accent">
                        {item.period}
                      </span>

                      <span className="rounded-full border border-line px-3 py-1 text-[10px] font-semibold tracking-wider text-muted">
                        {item.level}
                      </span>

                      {item.current && (
                        <span className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-semibold text-accent">
                          Currently Pursuing
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent sm:text-xl">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-muted">
                      {item.specialization}
                    </p>

                    <p className="mt-5 text-sm font-medium text-ink">
                      {item.institution}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {item.location}
                    </p>

                  </div>

                  {/* Academic Score */}
                  <div className="flex items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 sm:min-w-[115px] sm:flex-col sm:items-start sm:justify-center">
                    <span className="font-display text-2xl font-bold text-accent">
                      {item.score}
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                      {item.scoreLabel}
                    </span>
                  </div>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex items-center gap-3 border-t border-line pt-6">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <p className="text-xs leading-6 text-muted">
            Learning continuously, building projects and growing as a software engineer.
          </p>
        </div>

      </div>
    </section>
  )
}
