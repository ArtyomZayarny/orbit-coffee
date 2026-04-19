import { useEffect, useRef } from 'react';

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    const t = setTimeout(() => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
    }, 400);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);
  return ref;
}
