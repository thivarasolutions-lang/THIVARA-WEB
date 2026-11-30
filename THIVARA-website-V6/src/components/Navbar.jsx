import React, { useCallback, useEffect, useState } from 'react';

const links = [
  { name: 'Home', href: '#top', id: 'top' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Why Us', href: '#why', id: 'why' },
  { name: 'FAQ', href: '#faq', id: 'faq' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const WHATSAPP = 'https://wa.me/919445982865';
const PHONE = 'tel:+919384347879';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.5 8.5 0 1 1 21 11.5z" />
  </svg>
);

const Chevron = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('top');

  const close = useCallback(() => setOpen(false), []);

  // Solid bar after scrolling a little (always solid on mobile via CSS).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best = null;
        let bestRatio = 0;
        seen.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        });
        if (best) setActive(best);
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.1, 0.3, 0.6, 1] }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Menu: lock page scroll, close on Escape, close when widening to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={`tv-header ${scrolled || open ? 'is-solid' : ''}`}>
      <a href="#main" className="tv-skip">Skip to content</a>

      <div className="tv-bar">
        <a
          href="#top"
          className="tv-brand"
          aria-label="THIVARA Solutions – home"
          onClick={(e) => {
            close();
            if (window.scrollY > 0) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img src="/logo-mark.webp" alt="" width="44" height="44" className="tv-mark" decoding="async" fetchpriority="high" />
          <span className="tv-name">
            <span className="tv-name-main">THIVARA</span>
            <span className="tv-name-sub">SOLUTIONS</span>
          </span>
        </a>

        <nav className="tv-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={l.href} className={active === l.id ? 'is-active' : ''} aria-current={active === l.id ? 'true' : undefined}>
              {l.name}
            </a>
          ))}
        </nav>

        <div className="tv-actions">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-primary tv-cta">
            <ChatIcon /> WhatsApp
          </a>
          <a href={PHONE} className="tv-icon-btn tv-call" aria-label="Call THIVARA Solutions">
            <PhoneIcon />
          </a>
          <button
            type="button"
            className={`tv-icon-btn tv-burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="tv-drawer"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`tv-scrim ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />
      <div id="tv-drawer" className={`tv-drawer ${open ? 'is-open' : ''}`} aria-hidden={!open} {...(!open ? { inert: '' } : {})}>
        <nav aria-label="Mobile">
          {links.map((l) => (
            <a key={l.id} href={l.href} onClick={close} className={active === l.id ? 'is-active' : ''}>
              <span>{l.name}</span>
              <Chevron />
            </a>
          ))}
        </nav>
        <div className="tv-drawer-cta">
          <a href="#contact" onClick={close} className="btn-primary">Book Doorstep Support</a>
          <div className="tv-drawer-row">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-outline" onClick={close}><ChatIcon /> WhatsApp</a>
            <a href={PHONE} className="btn-outline" onClick={close}><PhoneIcon /> Call</a>
          </div>
          <a className="tv-drawer-mail" href="mailto:thivarasolutions@gmail.com">thivarasolutions@gmail.com</a>
        </div>
      </div>
    </header>
  );
}
