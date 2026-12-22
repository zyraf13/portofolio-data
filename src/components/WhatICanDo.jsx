import { motion } from 'framer-motion';
import { techIcons, capabilities } from '../data/portfolioData';
import TypewriterHeading from './TypewriterHeading';
import Reveal from './Reveal';

const WhatICanDo = () => {
  return (
    <section id="what-i-can-do" className="py-24 sm:py-32 px-4 sm:px-6 border-t border-line">
      <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left: Heading + Animated Squircle Tech Grid */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
            MY CAPABILITIES
          </p>
          <TypewriterHeading
            text="What I Can Do"
            className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight mb-4 min-h-[1.15em]"
          />
          <p className="text-muted text-sm sm:text-[15px] leading-relaxed mb-10 max-w-md">
            From SQL & Python ETL pipelines to ML/NLP modeling and enterprise network engineering — built with precision and clarity.
          </p>

          <div className="grid grid-cols-4 gap-3 sm:gap-3.5 max-w-[360px]">
            {techIcons.map((tool, i) => (
              <motion.div
                key={tool.name}
                title={tool.name}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
                whileHover={{ y: -5, scale: 1.06 }}
                className="group relative aspect-square rounded-2xl mono-card flex items-center justify-center p-3.5 cursor-default"
              >
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className={`w-8 h-8 object-contain opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 ${
                    tool.name === 'Next.js' || tool.name === 'Pandas' ? 'dark:invert' : ''
                  }`}
                />
                <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-accent text-accent-ink font-mono text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-20">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Numbered Capability Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:mt-8">
          {capabilities.map((cap, idx) => (
            <Reveal key={cap.number} delay={idx * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="mono-card rounded-2xl p-6 sm:p-7 flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-6 pb-5 border-b border-line">
                    <span className="font-display font-bold text-4xl text-ink/90 leading-none">
                      {cap.number}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase text-right max-w-[140px]">
                      {cap.label}
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl text-ink mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-7">
                    {cap.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-line/60">
                  {cap.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-canvas border border-line font-mono text-[11px] text-muted hover:text-ink hover:border-line-strong transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo;
