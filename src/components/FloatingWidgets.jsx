import { useEffect, useState } from 'react';
import { ArrowUp, Coffee } from 'lucide-react';

const FloatingWidgets = () => {
  const [showTop, setShowTop] = useState(false);
  const [cheers, setCheers] = useState(() => {
    try {
      const saved = localStorage.getItem('salman_coffee_count');
      return saved ? parseInt(saved, 10) : 128;
    } catch {
      return 128;
    }
  });
  const [expanded, setExpanded] = useState(false);
  const [cheered, setCheered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCoffee = () => {
    const next = cheers + 1;
    setCheers(next);
    setCheered(true);
    try {
      localStorage.setItem('salman_coffee_count', String(next));
    } catch {
      // ignore storage failure
    }
    setTimeout(() => setCheered(false), 1200);
  };

  return (
    <>
      {/* Left Floating Coffee Pill (inspired by the video) */}
      <button
        type="button"
        onClick={handleCoffee}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        aria-label="Send a virtual coffee"
        className="hidden sm:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 items-center gap-2 px-3 py-2.5 rounded-2xl nav-pill text-ink hover:scale-105 active:scale-95 transition-all duration-200 overflow-hidden"
      >
        <Coffee className={`w-4 h-4 shrink-0 transition-transform ${cheered ? 'scale-125 -rotate-12' : ''}`} />
        {expanded && (
          <span className="font-sans text-xs font-medium whitespace-nowrap pr-1">
            {cheered ? 'Thanks!' : 'Buy me a coffee'}
          </span>
        )}
        <span className="font-mono text-[11px] font-semibold text-muted">
          {cheers}
        </span>
      </button>

      {/* Bottom-Right Scroll to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full nav-pill text-ink flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </>
  );
};

export default FloatingWidgets;
