import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre Nós', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Galeria', href: '#gallery' },
];

// Altura total do header fixo: topbar (48px) + navbar (91px)
const HEADER_OFFSET = 48 + 91;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map(n => document.querySelector(n.href));
      let current = '#home';
      sections.forEach(sec => {
        if (sec && window.scrollY >= sec.offsetTop - HEADER_OFFSET - 16) {
          current = `#${sec.id}`;
        }
      });
      setActive(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    closeMenu();
    const el = document.querySelector(href);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="navbar-inner">
          <a href="#home" className="brand" onClick={e => handleNavClick(e, '#home')}>
            Renata Martins
            <small>Advocacia &amp; Consultoria</small>
          </a>

          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            {navItems.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`nav-link${active === item.href ? ' active' : ''}`}
                  onClick={e => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/553599473303?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
          >
            Agende uma Consulta
          </a>

          <button
            className={`mobile-toggle${menuOpen ? ' open' : ''}`}
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-overlay open" onClick={closeMenu}></div>
      )}
    </>
  );
}
