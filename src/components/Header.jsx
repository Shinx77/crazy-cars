import { useEffect, useState } from 'react';

const LINKS = [
  { id: 'cars', label: 'Buy a car' },
  { id: 'how', label: 'How it works' },
  { id: 'emi', label: 'EMI calculator' },
  { id: 'sell', label: 'Sell your car' },
];

export default function Header({ active }) {
  const [open, setOpen] = useState(false);

  // Close the phone menu if the window grows back to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)');
    const onChange = (e) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-bar">
        <a className="logo" href="#top" onClick={close}>
          CRAZY<span>/</span>CARS
        </a>

        <nav className="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.id}
              className={'nav-link' + (active === l.id ? ' active' : '')}
              href={'#' + l.id}
            >
              {l.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">Book a test drive</a>
        </nav>

        <button
          className="burger"
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
            <path d={open ? 'M6 6 L22 22 M22 6 L6 22' : 'M4 8 H24 M4 14 H24 M4 20 H24'} />
          </svg>
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          {LINKS.map((l) => (
            <a key={l.id} href={'#' + l.id} onClick={close}>{l.label}</a>
          ))}
          <a className="mobile-cta" href="#contact" onClick={close}>Book a test drive</a>
        </div>
      )}
    </header>
  );
}
