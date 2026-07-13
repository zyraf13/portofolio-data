import { useEffect, useRef, useState } from 'react';
import profilImg from '../assets/profil.jpeg';

const CountUp = ({ finalValue, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0;
            const duration = 2000;
            const increment = finalValue / (duration / 16);

            const timer = setInterval(() => {
              current += increment;
              if (current >= finalValue) {
                clearInterval(timer);
                setCount(finalValue);
              } else {
                setCount(Math.floor(current));
              }
            }, 16);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [finalValue]);

  return (
    <div ref={elementRef} className="font-display-lg text-headline-md text-primary font-bold mb-2">
      {count}{suffix}
    </div>
  );
};

const About = () => {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20" id="about">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Discover</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">About Me</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="glass-card p-2 rounded-xl relative overflow-hidden group">
              <img
                className="w-full h-auto aspect-[3/4] object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-500"
                alt="Portrait"
                src={profilImg}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              I'm a passionate Data Analyst specializing in bringing clarity to complex datasets.
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              With a strong foundation in S1 Informatika, I bridge the gap between technical data science and strategic business decisions. My approach combines rigorous statistical analysis with modern web technologies to create intuitive, actionable dashboards and models.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              I believe that data without context is just noise. My goal is to craft narratives from numbers, utilizing tools like Python, SQL, and advanced visualization frameworks to illuminate paths forward for organizations navigating complex technical landscapes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="glass-card p-6 rounded-xl text-center glow-hover transition-all duration-300">
                <CountUp finalValue={3} suffix="+" />
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Projects Completed</div>
              </div>
              <div className="glass-card p-6 rounded-xl text-center glow-hover transition-all duration-300">
                <div className="font-display-lg text-headline-md text-primary font-bold mb-2">S1</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Informatika</div>
              </div>
              <div className="glass-card p-6 rounded-xl text-center glow-hover transition-all duration-300">
                <CountUp finalValue={1} suffix="+" />
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
