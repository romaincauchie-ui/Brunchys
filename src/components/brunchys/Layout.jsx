import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Accueil', to: '/Home' },
  { label: 'Établissement', to: '/Etablissement' },
  { label: 'Notre Carte', to: '/NotreCarte' },
  { label: 'Offres', to: '/Offres' },
  { label: 'Contact', to: '/Contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/Home' || location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const transparent = isHome && !scrolled;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className={`max-w-6xl mx-auto transition-all duration-500 ${
        transparent
          ? 'bg-transparent'
          : 'bg-[#f5ede6]/95 backdrop-blur-md shadow-md rounded-full'
      }`}>
        <div className="flex items-center justify-between px-5 h-16">
          {/* Logo */}
          <Link to="/Home" className="flex-shrink-0">
            <img
              src="https://www.brunchys.be/wp-content/uploads/2024/02/Fichier-16.png"
              alt="Brunchy's"
              className="h-9 w-auto transition-all duration-500"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                    active
                      ? transparent
                        ? 'text-white'
                        : 'text-[#7a4f3a]'
                      : transparent
                      ? 'text-white/75 hover:text-white'
                      : 'text-[#a07060] hover:text-[#7a4f3a]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.smartendr.be/kiosk/?qr=954a0fc0-d7fc-4412-b24d-f3cc6da15497#start"
              target="_blank" rel="noopener noreferrer"
              className={`hidden lg:inline-flex items-center px-5 py-2 rounded-full text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                transparent
                  ? 'bg-white/20 text-white hover:bg-white hover:text-[#7a4f3a] backdrop-blur'
                  : 'bg-[#7a4f3a] text-white hover:bg-[#5e3a28]'
              }`}
            >
              Click&Collect
            </a>
            <button onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 ${transparent ? 'text-white' : 'text-[#7a4f3a]'}`}>
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-2 mx-auto max-w-6xl bg-[#f5ede6]/97 backdrop-blur-md rounded-3xl shadow-lg overflow-hidden"
          >
            <div className="px-6 py-7 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to}
                  className={`block w-full py-3 text-sm tracking-[0.2em] uppercase font-medium transition-colors ${
                    location.pathname === link.to ? 'text-[#7a4f3a]' : 'text-[#a07060] hover:text-[#7a4f3a]'
                  }`}>
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <a
                  href="https://www.smartendr.be/kiosk/?qr=954a0fc0-d7fc-4412-b24d-f3cc6da15497#start"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#7a4f3a] text-white text-xs tracking-[0.2em] uppercase font-medium"
                >
                  Click&Collect
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f5ede6] text-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <img src="https://www.brunchys.be/wp-content/uploads/2024/02/Fichier-16.png" alt="Brunchy's" className="h-10 mb-6" />
            <p className="text-stone-500 text-sm font-light leading-relaxed">
              Le coin chaleureux et tendance de Charleroi.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href="https://www.instagram.com/brunchys.be/" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-[#7a4f3a] transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="https://www.facebook.com/Brunchys.be" target="_blank" rel="noopener noreferrer" className="text-stone-500 hover:text-[#7a4f3a] transition-colors"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-5">Navigation</h5>
            <ul className="space-y-3">
              {navLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-stone-500 hover:text-[#7a4f3a] text-sm font-light transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-5">Horaires</h5>
            <ul className="space-y-2 text-stone-500 text-sm font-light">
              <li>Lundi – Jeudi : 08h – 15h</li>
              <li>Vendredi : 08h – 15h</li>
              <li>Samedi : 08h – 15h</li>
              <li>Dimanche : 08h – 15h</li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.3em] uppercase text-stone-400 mb-5">Contact</h5>
            <ul className="space-y-2 text-sm font-light">
              <li><a href="tel:0488420420" className="text-stone-500 hover:text-[#7a4f3a] transition-colors">0488 420 420</a></li>
              <li><a href="mailto:contact@brunchys.be" className="text-stone-500 hover:text-[#7a4f3a] transition-colors">contact@brunchys.be</a></li>
              <li className="text-stone-500">Place du Manège 3<br />6000 Charleroi</li>
              <li className="text-stone-400 text-xs pt-1">TVA : BE 078 1781594</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-xs text-stone-400">
            <span className="hover:text-stone-600 cursor-pointer transition-colors">Mentions Légales</span>
            <span className="hover:text-stone-600 cursor-pointer transition-colors">Données personnelles</span>
            <span className="hover:text-stone-600 cursor-pointer transition-colors">Cookies</span>
          </div>
          <p className="text-xs text-stone-400">© {new Date().getFullYear()} Brunchy's — Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}