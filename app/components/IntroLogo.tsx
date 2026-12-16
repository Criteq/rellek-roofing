'use client';
import { useEffect, useRef, useState } from 'react';

// Opening animation: the crest appears big in the middle of the screen,
// then shrinks and flies up into its usual spot in the header.
// Plays once per browser tab session.
export default function IntroLogo() {
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.classList.remove('intro-playing');
      setDone(true);
    };
    const seen = sessionStorage.getItem('rellek-intro');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) return finish();
    sessionStorage.setItem('rellek-intro', '1');

    window.scrollTo(0, 0);
    const target = document.querySelector<HTMLImageElement>('.site-header .brand img');
    const el = logo.current;
    const ov = overlay.current;
    if (!target || !el || !ov) return finish();

    // Hold the big logo for a moment, then fly it to the header crest.
    const hold = setTimeout(() => {
      const from = el.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const scale = to.width / from.width;
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      el.style.borderRadius = `${6 / scale}px`;
      ov.classList.add('intro-out');
    }, 1100);

    const end = setTimeout(finish, 1100 + 950);
    return () => { clearTimeout(hold); clearTimeout(end); };
  }, []);

  if (done) return null;
  return (
    <div ref={overlay} className="intro-overlay" aria-hidden="true">
      <img ref={logo} src="/rellek-logo.png" alt="" className="intro-logo" />
    </div>
  );
}
