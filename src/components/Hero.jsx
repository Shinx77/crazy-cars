import { useEffect, useRef } from 'react';

export default function Hero() {
  const carRef = useRef(null);

  // The car drives in via a CSS animation on load. On scroll it slides left
  // behind the text and fades. The style is written straight to the DOM node
  // so scrolling does not re-render React.
  useEffect(() => {
    const el = carRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let ticking = false;

    const update = () => {
      ticking = false;
      if (reduce.matches) {
        el.style.transform = 'none';
        el.style.opacity = '1';
        return;
      }
      const p = Math.max(0, Math.min(1, window.scrollY / 520));
      const travel = Math.min(720, window.innerWidth * 0.55);
      el.style.transform = `translateX(${(-p * travel).toFixed(1)}px)`;
      el.style.opacity = (1 - p * 0.75).toFixed(2);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Pre-owned cars · Mumbai region</p>
          <h1>Used cars with the price on the windscreen.</h1>
          <p className="lead">
            Every car on this page has its kilometres, owner count and asking price written out.
            Pick one, book a test drive, and check the papers before you pay.
          </p>
          <div className="hero-buttons">
            <a className="btn btn-red" href="#cars">See available cars</a>
            <a className="btn btn-outline" href="#sell">Sell yours</a>
          </div>
        </div>

        <div className="hero-car">
          <div className="hero-car-inner" ref={carRef}>
            <svg viewBox="0 0 480 220" role="img" aria-label="Illustration of a hatchback car">
              <ellipse cx="240" cy="196" rx="200" ry="10" fill="#0E1726" opacity="0.18" />
              <path d="M30 150 L48 112 Q60 90 96 86 L158 52 Q184 38 226 38 L304 38 Q346 42 372 74 L420 88 Q450 94 452 130 L452 156 Q452 164 444 164 L38 164 Q28 164 30 150 Z" fill="#0E1726" />
              <path d="M118 92 L168 62 Q188 52 220 52 L240 52 L240 92 Z" fill="#FFC93C" opacity="0.9" />
              <path d="M254 52 L300 52 Q330 56 350 80 L362 92 L254 92 Z" fill="#FFC93C" opacity="0.9" />
              <rect x="244" y="96" width="30" height="5" rx="2" fill="#FFC93C" />
              <rect x="424" y="112" width="26" height="12" fill="#D93A1F" />
              <circle cx="120" cy="166" r="32" fill="#EEF1F5" stroke="#0E1726" strokeWidth="10" />
              <circle cx="120" cy="166" r="9" fill="#0E1726" />
              <circle cx="372" cy="166" r="32" fill="#EEF1F5" stroke="#0E1726" strokeWidth="10" />
              <circle cx="372" cy="166" r="9" fill="#0E1726" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
