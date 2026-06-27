import { useState, useEffect } from 'react';
import { cn } from '../../utils/cn';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled ? 'bg-brand-50/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="#" className="font-display text-2xl md:text-3xl text-brand-900 z-50 relative">
          Beatriz<span className="text-brand-500">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#hero" className="text-brand-800 hover:text-brand-500 transition-colors font-medium text-sm tracking-wide">Inicio</a>
          <a href="#productos" className="text-brand-800 hover:text-brand-500 transition-colors font-medium text-sm tracking-wide">Colección</a>
          <a href="#contacto" className="text-brand-800 hover:text-brand-500 transition-colors font-medium text-sm tracking-wide">Contacto</a>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden z-50 relative p-2 -mr-2 text-brand-900 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className="w-6 flex flex-col items-end gap-1.5">
            <span className={cn("h-0.5 bg-current transition-all duration-300 ease-out", mobileMenuOpen ? "w-6 rotate-45 translate-y-2" : "w-6")} />
            <span className={cn("h-0.5 bg-current transition-all duration-300 ease-out", mobileMenuOpen ? "opacity-0" : "w-4")} />
            <span className={cn("h-0.5 bg-current transition-all duration-300 ease-out", mobileMenuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5")} />
          </div>
        </button>

        {/* Mobile Nav Overlay */}
        <div className={cn(
          "fixed inset-0 bg-brand-100 z-40 transition-all duration-500 flex flex-col justify-center px-8",
          mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        )}>
          <nav className="flex flex-col gap-8 text-center">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="font-display text-4xl text-brand-900 hover:text-brand-500 transition-colors">Inicio</a>
            <a href="#productos" onClick={() => setMobileMenuOpen(false)} className="font-display text-4xl text-brand-900 hover:text-brand-500 transition-colors">Colección</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="font-display text-4xl text-brand-900 hover:text-brand-500 transition-colors">Contacto</a>
          </nav>
        </div>
      </div>
    </header>
  );
};
