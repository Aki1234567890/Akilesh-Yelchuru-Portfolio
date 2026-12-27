(() => {
  if (!document.querySelector('[data-raptor]') || !('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const items = new Map();
  function update(video, state) {
    if (!state.visible || document.hidden || motion.matches || state.failed) {
      video.pause();
      if (motion.matches) state.box.classList.remove('playing');
      return;
    }
    if (!video.src) {
      const webm = video.canPlayType('video/webm; codecs="vp9"');
      state.fallback = !webm && state.project;
      if (!webm && !state.fallback) return;
      video.src = state.fallback ? 'assets/RAPTOR.mp4' :
        state.project ? 'assets/RAPTOR.webm' : 'assets/RAPTOR-card.webm';
    }
    video.play().catch(() => {});
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const state = items.get(entry.target);
      state.visible = entry.isIntersecting && entry.intersectionRatio >= .1;
      update(entry.target, state);
    }
  }, {threshold: [.1]});
  for (const box of document.querySelectorAll('[data-raptor]')) {
    const video = box.querySelector('video');
    const state = {box, project: box.dataset.raptor === 'project'};
    items.set(video, state);
    video.muted = true;
    video.addEventListener('playing', () => {
      if (!motion.matches) box.classList.add('playing');
    });
    video.addEventListener('error', () => {
      box.classList.remove('playing');
      if (state.project && !state.fallback && video.canPlayType('video/mp4')) {
        state.fallback = true;
        video.src = 'assets/RAPTOR.mp4';
        update(video, state);
      } else state.failed = true;
    });
    observer.observe(video);
  }
  const refresh = () => items.forEach((state, video) => update(video, state));
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
