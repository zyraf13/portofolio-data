import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import Reveal from './Reveal';

const WorkGallery = ({ onOpenArchive }) => {
  const [active, setActive] = useState(0);
  const total = featuredProjects.length;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const current = featuredProjects[active];

  return (
    <section id="work" className="py-24 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-container mx-auto">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
              SELECTED WORK
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight">
              Work Gallery
            </h2>
            <p className="text-muted text-sm sm:text-base mt-3 max-w-md">
              A curated collection of data pipelines, ML systems, and web apps built from my GitHub.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenArchive}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full border border-line-strong bg-surface hover:bg-accent hover:text-accent-ink hover:border-accent text-ink font-sans text-xs font-semibold transition-colors duration-200 flex items-center gap-2"
          >
            View More Projects
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.button>
        </Reveal>

        {/* 3D Stacked Interactive Carousel */}
        <Reveal delay={0.1}>
          <div className="relative h-[260px] sm:h-[380px] md:h-[430px] flex items-center justify-center mb-10">
            {featuredProjects.map((project, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              if (abs > 2) return null;

              const isCenter = offset === 0;
              const translateX = offset * 42;
              const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.62;
              const opacity = isCenter ? 1 : abs === 1 ? 0.42 : 0.14;
              const zIndex = 30 - abs * 10;
              const rotateY = offset * -14;

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  onClick={() => (isCenter ? null : setActive(idx))}
                  initial={false}
                  animate={{
                    x: `${translateX}%`,
                    scale,
                    opacity,
                    rotateY,
                  }}
                  whileHover={isCenter ? { y: -4 } : { opacity: 0.72 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                  style={{ zIndex, transformPerspective: 1200 }}
                  aria-label={isCenter ? project.title : `Select ${project.title}`}
                  className={`absolute w-[84%] sm:w-[68%] md:w-[62%] aspect-[16/9] rounded-2xl overflow-hidden border shadow-2xl transition-colors ${
                    isCenter
                      ? 'border-line-strong cursor-default shadow-[0_30px_80px_rgba(0,0,0,0.45)]'
                      : 'border-line cursor-pointer'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  {!isCenter && (
                    <div className="absolute inset-0 bg-canvas/35 backdrop-blur-[1px]" />
                  )}
                </motion.button>
              );
            })}

            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={prev}
              aria-label="Previous project"
              className="absolute left-1 sm:left-4 z-40 w-10 h-10 rounded-full nav-pill text-ink flex items-center justify-center"
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={next}
              aria-label="Next project"
              className="absolute right-1 sm:right-4 z-40 w-10 h-10 rounded-full nav-pill text-ink flex items-center justify-center"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </Reveal>

        {/* Active Project Meta */}
        <div className="max-w-2xl mx-auto text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-subtle uppercase mb-2">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {current.category} · {current.year}
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight mb-3">
                {current.title}
              </h3>
              <p className="text-muted text-sm sm:text-[15px] leading-relaxed mb-5">
                {current.description}
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-surface border border-line font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-center gap-6">
                <a
                  href={current.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-ink border-b border-line-strong hover:border-ink pb-0.5 transition-colors"
                >
                  View Project
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                {current.demo && (
                  <a
                    href={current.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-muted hover:text-ink transition-colors"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 mt-8">
            {featuredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show ${project.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === active ? 'w-7 bg-ink' : 'w-1.5 bg-line-strong hover:bg-muted'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkGallery;
