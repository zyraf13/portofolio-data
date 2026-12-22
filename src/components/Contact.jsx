import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';
import Reveal from './Reveal';

const GithubIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const Contact = ({ onOpenMessage }) => {
  const contactCards = [
    {
      num: '01',
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
    },
    {
      num: '02',
      label: 'GITHUB',
      value: profile.githubHandle,
      href: profile.github,
      Icon: GithubIcon,
      external: true,
    },
    {
      num: '03',
      label: 'LINKEDIN',
      value: profile.linkedinHandle,
      href: profile.linkedin,
      Icon: LinkedinIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-4 sm:px-6 border-t border-line relative overflow-hidden"
    >
      <div className="max-w-container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <Reveal className="lg:col-span-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-4">
            GET IN TOUCH
          </p>
          <h2 className="font-display font-bold uppercase text-ink leading-[0.95] tracking-[-0.03em] text-[clamp(3.2rem,8.5vw,6.2rem)] mb-6">
            LET'S
            <br />
            WORK
            <br />
            TOGETHER
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-sm leading-relaxed mb-8">
            Open to Data Analyst, Data Engineering, ML, and Network Infrastructure roles. Based in {profile.location}.
          </p>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href={profile.cvUrl}
            download="CV_Salman_Alfaris.pdf"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-accent text-accent-ink font-mono text-[11px] font-medium tracking-[0.14em] uppercase"
          >
            <Download className="w-3.5 h-3.5" />
            DOWNLOAD RESUME
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.a>
        </Reveal>

        <div className="lg:col-span-6 flex flex-col gap-3">
          {contactCards.map(({ num, label, value, href, Icon, external }, idx) => (
            <Reveal key={num} delay={idx * 0.06}>
              <motion.a
                whileHover={{ x: 4 }}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="mono-card rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-canvas border border-line flex items-center justify-center text-ink shrink-0 group-hover:bg-accent group-hover:text-accent-ink transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase mb-0.5">
                      {label}
                    </div>
                    <div className="font-sans text-sm font-medium text-ink truncate">
                      {value}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[11px] text-subtle">{num}</span>
                  <ArrowUpRight className="w-4 h-4 text-subtle group-hover:text-ink transition-colors" />
                </div>
              </motion.a>
            </Reveal>
          ))}

          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={onOpenMessage}
            className="mt-2 w-full py-5 px-6 rounded-full bg-accent text-accent-ink font-mono text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center gap-2.5 shadow-lg"
          >
            SEND ME A MESSAGE
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <footer className="max-w-container mx-auto mt-20 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle font-mono">
        <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
        <span>Built with React · Tailwind CSS · Framer Motion</span>
      </footer>
    </section>
  );
};

export default Contact;
