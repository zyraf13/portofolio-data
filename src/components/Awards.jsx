import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderOpen, X } from 'lucide-react';
import {
  awardsAndCertificates,
  graduationMoments,
  profile,
} from '../data/portfolioData';
import TypewriterHeading from './TypewriterHeading';
import Reveal from './Reveal';

const Awards = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="awards" className="py-24 sm:py-32 px-4 sm:px-6 border-t border-line">
      <div className="max-w-container mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-subtle uppercase mb-3">
              CREDENTIALS & RECOGNITION
            </p>
            <TypewriterHeading
              text="Awards & Certificates"
              className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight mb-3 min-h-[1.15em]"
            />
            <p className="text-muted text-sm sm:text-[15px] max-w-xl">
              Verified industry certifications, published IJCS research, and academic credentials.
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href={profile.driveCertsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto px-5 py-2.5 rounded-full border border-line-strong bg-surface hover:bg-accent hover:text-accent-ink hover:border-accent text-ink font-sans text-xs font-semibold transition-colors flex items-center gap-2"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            Google Drive Folder
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>

        {/* Real Certificates Thumbnail Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {awardsAndCertificates.slice(0, 6).map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="mono-card rounded-2xl overflow-hidden flex flex-col h-full group"
              >
                <button
                  type="button"
                  onClick={() => cert.image && setLightbox({ src: cert.image, alt: cert.title, pdf: cert.pdf || cert.url })}
                  className="aspect-[16/11] w-full bg-surface-elevated overflow-hidden cursor-zoom-in relative border-b border-line"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/75 text-white font-mono text-[9px] tracking-[0.16em] uppercase backdrop-blur-sm">
                    {cert.badge}
                  </span>
                </button>

                <div className="p-5 flex items-start justify-between gap-3 flex-1">
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-base text-ink leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-muted text-xs mt-1 leading-relaxed">
                      {cert.issuer} · <span className="font-mono text-subtle">{cert.year}</span>
                    </p>
                  </div>
                  {(cert.pdf || cert.url) && (
                    <a
                      href={cert.pdf || cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${cert.title}`}
                      className="w-8 h-8 rounded-full border border-line hover:border-line-strong flex items-center justify-center text-muted hover:text-ink shrink-0 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Remaining Certificates Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {awardsAndCertificates.slice(6).map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.08}>
              <a
                href={cert.pdf || cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-card rounded-2xl p-5 flex items-center justify-between gap-4 group h-full"
              >
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-subtle uppercase">
                    {cert.badge} · {cert.year}
                  </span>
                  <h3 className="font-display font-semibold text-base text-ink mt-1 group-hover:underline underline-offset-4">
                    {cert.title}
                  </h3>
                  <p className="text-muted text-xs mt-0.5">{cert.issuer}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-subtle group-hover:text-ink transition-colors shrink-0" />
              </a>
            </Reveal>
          ))}
        </div>

        {/* Separate Tasteful Graduation Strip (no mixing with Experience!) */}
        <Reveal>
          <div className="pt-10 border-t border-line">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-subtle uppercase mb-1">
                  MILESTONE · {profile.campus}
                </p>
                <h3 className="font-display font-semibold text-xl text-ink">
                  Graduation Moments — Class of 2024
                </h3>
              </div>
              <span className="font-mono text-[11px] text-subtle">
                {profile.degree}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {graduationMoments.map((photo, idx) => (
                <motion.button
                  key={idx}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => setLightbox(photo)}
                  className="group aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface cursor-zoom-in relative"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                </motion.button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 gap-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl bg-white"
          />
          {lightbox.pdf && (
            <a
              href={lightbox.pdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="px-5 py-2 rounded-full bg-white text-black font-mono text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:scale-105 transition-transform"
            >
              Open Full Document
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </section>
  );
};

export default Awards;
