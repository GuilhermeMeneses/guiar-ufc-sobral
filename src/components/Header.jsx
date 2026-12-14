import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#problema', label: 'O Problema' },
  { href: '#tecnologia', label: 'Tecnologia' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#equipe', label: 'Equipe' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#topo" className="brand-logo" aria-label="GuiAR - Página inicial">
          <span className="brand-gui">Gui</span>
          <span className="brand-ar">AR</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>

        <nav className="header-nav" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <span className="institutional-badge">
            <span className="institutional-badge-dot" aria-hidden="true" />
            UFC • Campus Sobral
          </span>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Menu móvel">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
