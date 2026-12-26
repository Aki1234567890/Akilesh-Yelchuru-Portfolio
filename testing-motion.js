(() => {
    const card = document.querySelector('.testing-motion');
    const video = card.querySelector('video');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let loaded = false;

    function sync() {
        if (reduced.matches || document.hidden || !visible) {
            video.pause();
            if (reduced.matches && loaded) {
                video.replaceChildren();
                video.load();
                card.classList.remove('is-playing');
                loaded = false;
            }
            return;
        }
        if (!loaded) {
            for (const [url, type] of [
                [video.dataset.webm, 'video/webm; codecs="vp9"'],
                [video.dataset.mp4, 'video/mp4'],
            ]) {
                const source = document.createElement('source');
                source.src = url;
                source.type = type;
                video.append(source);
            }
            loaded = true;
        }
        if (video.paused) video.play().catch(() => {});
    }

    video.addEventListener('playing', () => {
        if (!reduced.matches) card.classList.add('is-playing');
    });
    video.addEventListener('error', () => card.classList.remove('is-playing'));
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }).observe(card);
    } else {
        visible = true;
        sync();
    }
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
})();
