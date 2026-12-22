// Scroll reveals and parallax. Does nothing when the visitor prefers reduced motion.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  document.documentElement.classList.add('motion');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

  // data-parallax="0.2": the element drifts by 20% of the distance scrolled, measured
  // from the top of the page (hero) or from the middle of the screen (data-parallax-center).
  const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map((el) => ({
    el,
    frame: el.parentElement!,
    speed: Number(el.dataset.parallax),
    centered: 'parallaxCenter' in el.dataset,
  }));

  let queued = false;
  const update = () => {
    queued = false;
    const viewport = window.innerHeight;
    // Read every position first, then write, so scrolling never forces extra layouts.
    const moves = layers.map(({ frame, speed, centered }) => {
      const rect = frame.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewport) return null;
      const distance = centered
        ? viewport / 2 - (rect.top + rect.height / 2)
        : Math.max(0, -rect.top);
      return distance * speed;
    });
    layers.forEach(({ el }, i) => {
      if (moves[i] !== null) el.style.transform = `translate3d(0, ${moves[i]!.toFixed(1)}px, 0)`;
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}
