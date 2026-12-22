import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { archiveProjects, featuredProjects, profile } from '../data/portfolioData';

const ProjectsArchive = ({ onBackHome, onOpenContact }) => {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 min-h-screen bg-canvas">
      <div className="max-w-container mx-auto">
        {/* Back link */}
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-muted hover:text-ink uppercase mb-10 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Portfolio
        </button>

        {/* Technical Projects Numbered Archive */}
        <section id="technical" className="mb-24 sm:mb-32">
          <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
            ARCHIVE · GITHUB.COM/ZYRAF13
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mb-4">
            Technical Projects
          </h1>
          <p className="text-muted text-sm sm:text-base max-w-xl mb-12">
            A complete index of public repositories spanning data analytics, machine learning, AI tooling, and web applications.
          </p>

          <div className="border-t border-line divide-y divide-line">
            {archiveProjects.map((proj) => (
              <div
                key={proj.number}
                className="group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface/50 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
              >
                <div className="flex items-start gap-5 sm:gap-8 min-w-0">
                  <span className="font-mono text-xs text-subtle pt-1 shrink-0">
                    {proj.number}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display font-semibold text-lg sm:text-xl text-ink break-words group-hover:translate-x-0.5 transition-transform">
                      {proj.title}
                    </h2>
                    <p className="text-muted text-sm mt-1.5 max-w-2xl leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-2.5 font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
                      <span>{proj.stack}</span>
                      <span>·</span>
                      <span>{proj.year}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-9 sm:pl-0 shrink-0">
                  {proj.demo && (
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full border border-line hover:border-line-strong text-muted hover:text-ink font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                    >
                      Demo
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${proj.title} on GitHub`}
                    className="w-9 h-9 rounded-full border border-line group-hover:border-line-strong flex items-center justify-center text-muted group-hover:text-ink transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Beyond Code / Visual Showcase Grid */}
        <section id="beyond-code" className="mb-24 sm:mb-32">
          <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
            VISUAL SHOWCASE
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight mb-4">
            Beyond Code
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mb-12">
            Generated studio mockups and live screenshots highlighting interface craft, data storytelling, and product design.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => (
              <a
                key={project.id}
                href={project.demo || project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group mono-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-surface">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
                      {String(idx + 1).padStart(2, '0')} · {project.category}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-ink mt-1">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-subtle group-hover:text-ink transition-colors shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Bottom CTA matching video */}
        <section className="py-16 border-t border-line flex flex-col sm:flex-row sm:items-end justify-between gap-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
              HAVE A PROJECT IN MIND?
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight leading-[1.02]">
              Let's build
              <br />
              something useful.
            </h2>
          </div>

          <button
            onClick={onOpenContact}
            className="self-start sm:self-auto px-8 py-4 rounded-full bg-accent text-accent-ink font-sans text-sm font-semibold inline-flex items-center gap-2 hover:scale-[1.03] active:scale-95 transition-transform"
          >
            Hire Me
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        <footer className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle font-mono">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">
            {profile.githubHandle}
          </a>
        </footer>
      </div>
    </div>
  );
};

export default ProjectsArchive;
