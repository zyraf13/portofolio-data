import { useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

const Navbar = ({ isDark, onToggleTheme, view, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const mainLinks = [
    { id: 'work', label: 'WORK' },
    { id: 'what-i-can-do', label: 'WHAT I CAN DO' },
    { id: 'about', label: 'ABOUT' },
    { id: 'awards', label: 'AWARDS' },
    { id: 'experience', label: 'EXPERIENCE' },
  ];

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate('home', id);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav className="max-w-[1120px] mx-auto nav-pill rounded-full px-3 sm:px-4 py-2 flex items-center justify-between pointer-events-auto">
        {/* Brand */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 group pr-2"
          aria-label="Go to home"
        >
          <span className="w-8 h-8 rounded-full bg-accent text-accent-ink font-display font-bold text-xs flex items-center justify-center tracking-tight transition-transform duration-300 group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="font-display font-semibold text-sm tracking-[0.14em] text-ink">
            {profile.shortName}
          </span>
        </button>

        {/* Center Links */}
        {view === 'home' ? (
          <div className="hidden lg:flex items-center gap-7">
            {mainLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted hover:text-ink transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="hidden lg:flex items-center gap-7">
            <button
              onClick={() => onNavigate('home', 'home')}
              className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted hover:text-ink transition-colors"
            >
              ← BACK HOME
            </button>
            <button
              onClick={() => onNavigate('archive', 'technical')}
              className="font-mono text-[11px] font-medium tracking-[0.14em] text-ink transition-colors"
            >
              TECHNICAL
            </button>
            <button
              onClick={() => onNavigate('archive', 'beyond-code')}
              className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted hover:text-ink transition-colors"
            >
              GALLERY
            </button>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => onToggleTheme(e)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-full border border-line hover:border-line-strong bg-surface/60 text-ink flex items-center justify-center transition-all duration-200 hover:scale-105"
          >
            {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-accent text-accent-ink font-sans text-xs font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          >
            Hire Me
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 rounded-full border border-line text-ink flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden max-w-[1120px] mx-auto mt-2 nav-pill rounded-2xl p-4 flex flex-col gap-1 pointer-events-auto">
          {mainLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className="text-left px-3 py-2.5 rounded-xl font-mono text-xs tracking-[0.14em] text-muted hover:text-ink hover:bg-canvas/70 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onNavigate('archive', 'technical');
            }}
            className="text-left px-3 py-2.5 rounded-xl font-mono text-xs tracking-[0.14em] text-muted hover:text-ink hover:bg-canvas/70 transition-colors"
          >
            ALL PROJECTS
          </button>
          <button
            onClick={() => handleLinkClick('contact')}
            className="mt-2 w-full py-2.5 rounded-full bg-accent text-accent-ink font-sans text-xs font-semibold"
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
