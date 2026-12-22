import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroCutout from '../assets/hero-cutout.png';
import { profile, marqueeKeywords } from '../data/portfolioData';

const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax motion
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const marqueeY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const metaOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const repeatedText = `${profile.marqueeText}  ·  ${profile.marqueeText}  ·  `;

  return (
    <>
      <section
        ref={sectionRef}
        id="home"
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-end bg-canvas"
      >
        {/* Subtle ambient breathing orb */}
        <div
          aria-hidden="true"
          className="ambient-orb pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-neutral-500 via-white to-neutral-400 blur-[110px]"
        />

        {/* Editorial grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 editorial-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />

        {/* Giant Outlined Marquee Typography Behind Portrait */}
        <motion.div
          style={{ y: marqueeY }}
          aria-hidden="true"
          className="absolute inset-x-0 top-[46%] sm:top-[48%] -translate-y-1/2 z-10 overflow-hidden select-none pointer-events-none"
        >
          <div className="animate-marquee-slow">
            <span className="outline-text font-display font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap text-[clamp(5.5rem,20vw,17rem)] pr-10">
              {repeatedText}
            </span>
            <span className="outline-text font-display font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap text-[clamp(5.5rem,20vw,17rem)] pr-10">
              {repeatedText}
            </span>
          </div>
        </motion.div>

        {/* Bottom-Left Intro Meta */}
        <motion.div
          style={{ opacity: metaOpacity }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex flex-col gap-1.5 absolute left-8 lg:left-12 bottom-10 z-30 pointer-events-none"
        >
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-subtle uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            PORTFOLIO · {new Date().getFullYear()}
          </span>
          <span className="font-sans text-xs text-muted max-w-[260px] leading-relaxed">
            {profile.role}
          </span>
          <span className="font-mono text-[10px] text-subtle">
            {profile.location}
          </span>
        </motion.div>

        {/* Center Cutout Portrait with entrance + gentle float + parallax */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex justify-center items-end w-full pt-24 sm:pt-28 pointer-events-none"
        >
          <motion.img
            src={heroCutout}
            alt={profile.fullName}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[74vh] sm:h-[82vh] md:h-[86vh] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.28)] select-none"
          />
        </motion.div>

        {/* Bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas to-transparent z-20"
        />

        {/* Right Vertical Scroll Down Indicator */}
        <motion.a
          href="#work"
          style={{ opacity: metaOpacity }}
          aria-label="Scroll to Work Gallery"
          className="hidden sm:flex flex-col items-center gap-3 absolute right-6 lg:right-10 bottom-10 z-30 text-muted hover:text-ink transition-colors group"
        >
          <span className="writing-vertical font-mono text-[10px] tracking-[0.26em] uppercase">
            SCROLL DOWN
          </span>
          <span className="w-px h-12 bg-line-strong relative overflow-hidden">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ink"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.a>
      </section>

      {/* Live Keyword Ticker Strip */}
      <div className="border-y border-line bg-surface/70 py-4 overflow-hidden select-none">
        <div className="animate-marquee-fast flex items-center gap-8">
          {[...marqueeKeywords, ...marqueeKeywords].map((word, idx) => (
            <span
              key={idx}
              className="flex items-center gap-8 font-mono text-[11px] tracking-[0.18em] text-muted uppercase whitespace-nowrap"
            >
              <span>{word}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-line-strong" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
