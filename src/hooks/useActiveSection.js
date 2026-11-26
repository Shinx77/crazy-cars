import { useEffect, useState } from 'react';

// Returns the id of the last section whose top has scrolled past the header.
// State only changes when the active section changes, so scrolling inside
// one section does not re-render the page.
export function useActiveSection(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    let ticking = false;

    const read = () => {
      let current = '';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      });
      setActive(current);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}
