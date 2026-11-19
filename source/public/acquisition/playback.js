// The standalone assessment page and the React site use the same playback policy.
export function observeFilm(video) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  function sync() {
    const play = visible && !document.hidden && !motion.matches;
    video.autoplay = play;
    if (!play) {
      video.pause();
      return;
    }
    video.muted = true;
    if (video.dataset.src && !video.getAttribute('src')) video.src = video.dataset.src;
    video.play().catch(() => {}); // Browsers that restrict autoplay retain the poster.
  }
  const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio > 0;
    sync();
  }, {threshold: [0, 0.05]});
  if (observer) observer.observe(video);
  else {visible = true; sync();}
  motion.addEventListener?.('change', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
    observer?.disconnect();
    document.removeEventListener('visibilitychange', sync);
    motion.removeEventListener?.('change', sync);
    video.pause();
  };
}
