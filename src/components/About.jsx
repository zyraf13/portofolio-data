import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RotateCw } from 'lucide-react';
import {
  profile,
  aboutStats,
  currentlyItems,
  traitCards,
} from '../data/portfolioData';
import profilNatural from '../assets/profil-natural.jpg';
import TypewriterHeading from './TypewriterHeading';
import Reveal from './Reveal';

const CountUp = ({ target, suffix = '' }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1200;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
};

const About = () => {
  const [deckIndex, setDeckIndex] = useState(0);
  const [bursts, setBursts] = useState([]);
  const [rippleKey, setRippleKey] = useState(0);

  const cycleDeck = () => {
    const nextIdx = (deckIndex + 1) % traitCards.length;
    const currentTrait = traitCards[nextIdx];
    const burstId = Date.now();

    setDeckIndex(nextIdx);
    setRippleKey((k) => k + 1);

    const particles = Array.from({ length: 12 }).map((_, i) => {
      const angle = (i / 12) * Math.PI * 2 + Math.random() * 0.25;
      const dist = 68 + Math.random() * 48;
      return {
        id: `${burstId}-${i}`,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 14,
        char: i % 3 === 0 ? '✦' : i % 3 === 1 ? '◆' : '•',
        size: i % 3 === 0 ? 'text-sm' : 'text-[10px]',
      };
    });

    setBursts((prev) => [
      ...prev,
      { id: burstId, label: currentTrait.title, particles },
    ]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 950);
  };

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 border-t border-line">
      <div className="max-w-container mx-auto">
        <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
          ABOUT ME
        </p>
        <TypewriterHeading
          text="Problem Solver. Data Builder."
          className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight mb-12 min-h-[1.15em]"
        />

        {/* Top Identity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          <Reveal className="lg:col-span-4">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              className="mono-card rounded-2xl p-2 overflow-hidden group"
            >
              <img
                src={profilNatural}
                alt={profile.fullName}
                className="w-full aspect-[4/5] object-cover object-top rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8 flex flex-col justify-between h-full">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-ink tracking-wide uppercase mb-5">
                {profile.fullName}
              </h3>

              {/* Animated Count-up Stat Row */}
              <div className="flex flex-wrap gap-8 sm:gap-12 pb-6 mb-6 border-b border-line">
                {aboutStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display font-bold text-2xl sm:text-3xl text-ink leading-none mb-1.5">
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-muted text-sm sm:text-[15px] leading-relaxed mb-4">
                I'm a <strong className="text-ink font-medium">Bachelor of Science in Informatics</strong> graduate from{' '}
                <strong className="text-ink font-medium">{profile.campus}</strong> specializing in Data Analysis, SQL,
                Python data pipelines, ETL, and Machine Learning. I also published peer-reviewed NLP research in the{' '}
                <strong className="text-ink font-medium">Indonesian Journal of Computer Science (IJCS)</strong>.
              </p>
              <p className="text-muted text-sm sm:text-[15px] leading-relaxed mb-6">
                Currently working as a <strong className="text-ink font-medium">Network Infrastructure Engineer at PT Varnion</strong>{' '}
                while taking on freelance projects in Data Analytics, ML modeling, and bilingual (ID/EN) LLM evaluation —
                combining analytical rigor with hands-on infrastructure experience.
              </p>

              <a
                href={profile.cvUrl}
                download="CV_Salman_Alfaris.pdf"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-ink border-b border-line-strong hover:border-ink pb-0.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download my resume
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bottom Row: CURRENTLY + Interactive Stacked TRAIT Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-8 border-t border-line">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-subtle uppercase mb-4">
              CURRENTLY
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentlyItems.map((item, idx) => (
                <Reveal key={item.label} delay={idx * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="mono-card rounded-xl p-4 h-full"
                  >
                    <div className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase mb-1.5">
                      {item.label}
                    </div>
                    <div className="font-sans text-sm font-medium text-ink leading-snug">
                      {item.title}
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
            <button
              type="button"
              onClick={cycleDeck}
              className="group relative w-full max-w-[320px] h-[180px] text-left cursor-pointer focus:outline-none"
              aria-label="Cycle trait card"
            >
              {/* Expanding ripple ring on click */}
              <AnimatePresence>
                {rippleKey > 0 && (
                  <motion.span
                    key={rippleKey}
                    initial={{ scale: 0.75, opacity: 0.55 }}
                    animate={{ scale: 1.28, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.58, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-ink z-0"
                  />
                )}
              </AnimatePresence>

              {/* Sparkle burst + floating badge on click */}
              <AnimatePresence>
                {bursts.map((burst) => (
                  <div
                    key={burst.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center z-30"
                  >
                    {burst.particles.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                        animate={{
                          x: p.x,
                          y: p.y,
                          scale: 1.2,
                          opacity: 0,
                          rotate: 90,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute font-mono text-ink select-none ${p.size}`}
                      >
                        {p.char}
                      </motion.span>
                    ))}
                    <motion.span
                      initial={{ y: -12, opacity: 1, scale: 0.85 }}
                      animate={{ y: -108, opacity: 0, scale: 1.05 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="px-3 py-1 rounded-full bg-accent text-accent-ink font-mono text-[10px] font-semibold tracking-wider uppercase shadow-lg whitespace-nowrap"
                    >
                      ✦ {burst.label}
                    </motion.span>
                  </div>
                ))}
              </AnimatePresence>

              {[2, 1, 0].map((layer) => {
                const idx = (deckIndex + layer) % traitCards.length;
                const card = traitCards[idx];
                const isTop = layer === 0;
                const rotate = layer === 0 ? -1 : layer === 1 ? 3 : 7;
                const translateY = layer * 4;
                const translateX = layer * 10;

                return (
                  <motion.div
                    key={`${card.title}-${deckIndex}-${layer}`}
                    initial={
                      isTop
                        ? { scale: 0.92, rotate: -7, y: 18, opacity: 0.65 }
                        : undefined
                    }
                    animate={{
                      rotate,
                      y: translateY,
                      x: translateX,
                      scale: 1 - layer * 0.04,
                      opacity: isTop ? 1 : 0.75,
                    }}
                    whileHover={isTop ? { y: -7, rotate: 0 } : undefined}
                    whileTap={isTop ? { scale: 0.96, rotate: 3 } : undefined}
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    style={{ zIndex: 10 - layer }}
                    className={`absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border shadow-lg ${
                      isTop
                        ? 'bg-surface-elevated border-line-strong'
                        : 'bg-surface border-line'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-subtle uppercase">
                        TRAIT
                      </span>
                      <span className="font-mono text-[10px] text-subtle">
                        {card.tag}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-2xl text-ink mb-1.5">
                        {card.title}
                      </h4>
                      <p className="text-muted text-xs leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </button>
            <div className="flex items-center gap-1.5 mt-5 font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
              <RotateCw className="w-3 h-3" />
              Click card to flip ({deckIndex + 1}/{traitCards.length})
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
