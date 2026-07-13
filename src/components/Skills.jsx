import { skillsData } from '../data/skills';

const Skills = () => {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20" id="skills">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Expertise</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Technical Skills</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        <div className="relative overflow-hidden w-full py-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex w-max animate-marquee gap-8 pause-on-hover items-stretch">
            {/* Original Items */}
            {skillsData.map((category, index) => (
              <div key={`orig-${index}`} className="glass-card p-8 rounded-xl glow-hover transition-all duration-300 w-[300px] sm:w-[400px] shrink-0 flex flex-col">
                <h3 className="font-headline-sm text-headline-sm text-primary mb-6">{category.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-surface-variant text-on-surface px-4 py-2 rounded-lg font-body-md text-body-md border border-white/5 hover:bg-surface-variant-hover transition-colors">
                      <img src={skill.icon} alt={skill.name} className="w-6 h-6 object-contain" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {/* Duplicated Items for seamless scrolling */}
            {skillsData.map((category, index) => (
              <div key={`dup-${index}`} className="glass-card p-8 rounded-xl glow-hover transition-all duration-300 w-[300px] sm:w-[400px] shrink-0 flex flex-col">
                <h3 className="font-headline-sm text-headline-sm text-primary mb-6">{category.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-surface-variant text-on-surface px-4 py-2 rounded-lg font-body-md text-body-md border border-white/5 hover:bg-surface-variant-hover transition-colors">
                      <img src={skill.icon} alt={skill.name} className="w-6 h-6 object-contain" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
