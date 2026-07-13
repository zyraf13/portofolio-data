import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-slate-900/60 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(76,215,246,0.1)] z-50">
      <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto z-50">
        <a className="font-display-lg text-headline-sm font-bold text-primary tracking-tight" href="#home">
          Salman Alfaris
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 font-label-caps text-label-caps">
          <a className="text-primary border-b-2 border-primary pb-1" href="#home">Home</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#about">About</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#skills">Skills</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#projects">Projects</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#experience">Experience</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#contact">Contact</a>
        </div>
        
        {/* CTA */}
        <a 
          className="hidden md:inline-flex bg-gradient-primary text-white font-label-caps text-label-caps px-6 py-2 rounded transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95" 
          href="#contact"
        >
          Hire Me
        </a>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Nav (simple dropdown) */}
      {isOpen && (
        <div className="md:hidden bg-surface border-b border-white/10 px-gutter py-4 flex flex-col gap-4 font-label-caps text-label-caps">
          <a className="text-primary" href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#experience" onClick={() => setIsOpen(false)}>Experience</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
