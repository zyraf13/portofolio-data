import { experiences } from '../data/portfolioData';
import ExperienceVisual from './ExperienceVisuals';
import TypewriterHeading from './TypewriterHeading';
import Reveal from './Reveal';

const Experience = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 border-t border-line">
      <div className="max-w-container mx-auto">
        <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
          WORK & TECHNICAL EXPERIENCE
        </p>
        <TypewriterHeading
          text="Experience & Journey"
          className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight mb-4 min-h-[1.15em]"
        />
        <p className="text-muted text-sm sm:text-[15px] mb-16 max-w-xl">
          Enterprise network infrastructure, freelance data engineering & ML pipelines, bilingual AI evaluation, and hands-on field work.
        </p>

        {/* Zigzag rows with bespoke live animated visuals */}
        <div className="flex flex-col gap-16 sm:gap-24">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <Reveal key={exp.id} delay={0.05}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
                        {String(idx + 1).padStart(2, '0')} · {exp.org}
                      </span>
                      <span className="font-mono text-[11px] text-subtle">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight mb-1.5">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-[11px] text-subtle mb-4">
                      {exp.location}
                    </p>

                    <ul className="space-y-2.5 text-muted text-sm sm:text-[15px] leading-relaxed mb-6">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-ink/60 mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-surface border border-line font-mono text-[11px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ExperienceVisual type={exp.visual} />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
