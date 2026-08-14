import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Header() {
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.getElementById('navbar');
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add('shadow-[0_10px_40px_rgba(26,26,26,0.05)]');
          nav.classList.remove('border-outline-variant/30');
        } else {
          nav.classList.remove('shadow-[0_10px_40px_rgba(26,26,26,0.05)]');
          nav.classList.add('border-outline-variant/30');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="bg-background/80 dark:bg-background/80 backdrop-blur-md docked full-width top-0 sticky border-b border-outline-variant/30 flat no shadows z-50 transition-all duration-300" id="navbar">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop w-full h-20 max-w-container-max mx-auto">
        <Link className="font-display-lg text-headline-md tracking-tighter text-primary dark:text-on-background hover:opacity-80 transition-opacity" to="/">
          ESTATE ELITE
        </Link>
        <div className="hidden md:flex items-center space-x-gutter">
          <Link className="font-label-caps text-label-caps uppercase tracking-widest text-secondary dark:text-secondary-fixed border-b border-secondary pb-1 hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300" to="/">
            Home
          </Link>
          <Link className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300" to="/gallery">
            Gallery
          </Link>
          <Link className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-300" to="/contact">
            Contact
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="hidden md:block font-label-caps text-label-caps uppercase tracking-widest px-8 py-4 bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary transition-colors duration-300 scale-95 duration-200 ease-in-out">
            VIP Access
          </button>
          <button className="md:hidden text-primary">
            <span className="material-symbols-outlined" data-icon="menu">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
