const Footer = () => {
  return (
    <footer className="w-full py-12 bg-surface-dim border-t border-white/5 relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-6">
        <div className="font-display-lg text-headline-sm text-primary">Salman Alfaris</div>
        <div className="flex gap-6 font-body-md text-body-md">
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">LinkedIn</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="https://github.com/zyraf13" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Kaggle</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100" href="#">Tableau</a>
        </div>
        <div className="text-on-surface-variant font-label-caps text-label-caps">
          © {new Date().getFullYear()} Data Portfolio. Built with Precision.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
