(() => {
  const spotlightTrack = document.querySelector('#spotlight-track');
  if (spotlightTrack) {
    spotlightTrack.querySelectorAll('.spotlight-card').forEach(card => {
      const preview = card.querySelector('.spotlight-hover-video');
      if (!preview) return;
      const startPreview = () => {
        if (card.classList.contains('spotlight-video-playing')) return;
        card.classList.add('spotlight-video-playing');
        const playFromStartPoint = () => {
          if (!card.classList.contains('spotlight-video-playing')) return;
          const startAt = Number(preview.dataset.previewStart) || 0;
          if (startAt > 0) preview.currentTime = startAt;
          const playRequest = preview.play();
          if (playRequest && typeof playRequest.catch === 'function') {
            playRequest.catch(() => card.classList.remove('spotlight-video-playing'));
          }
        };
        if (preview.readyState >= 1) {
          playFromStartPoint();
        } else {
          preview.addEventListener('loadedmetadata', playFromStartPoint, { once: true });
          preview.load();
        }
      };
      const stopPreview = () => {
        preview.pause();
        preview.currentTime = 0;
        card.classList.remove('spotlight-video-playing');
      };
      card.addEventListener('pointerenter', startPreview);
      card.addEventListener('pointerleave', stopPreview);
      card.addEventListener('focus', startPreview);
      card.addEventListener('blur', stopPreview);
      preview.addEventListener('error', () => card.classList.remove('spotlight-video-playing'));
    });

    document.querySelectorAll('[data-spotlight-scroll]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.spotlightScroll) || 1;
        spotlightTrack.scrollBy({ left: direction * Math.max(280, spotlightTrack.clientWidth * 0.82), behavior: 'smooth' });
      });
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reducedMotion.matches) {
      let paused = false;
      spotlightTrack.addEventListener('pointerenter', () => { paused = true; });
      spotlightTrack.addEventListener('pointerleave', () => { paused = false; });
      spotlightTrack.addEventListener('focusin', () => { paused = true; });
      spotlightTrack.addEventListener('focusout', event => {
        if (!spotlightTrack.contains(event.relatedTarget)) paused = false;
      });
      window.setInterval(() => {
        if (paused || document.hidden) return;
        const atEnd = spotlightTrack.scrollLeft + spotlightTrack.clientWidth >= spotlightTrack.scrollWidth - 4;
        if (atEnd) {
          spotlightTrack.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          spotlightTrack.scrollBy({ left: Math.max(280, spotlightTrack.clientWidth * 0.82), behavior: 'smooth' });
        }
      }, 4000);
    }
  }

  const achievementGallery = document.querySelector('#achievement-gallery');
  if (achievementGallery) {
    document.querySelectorAll('[data-achievement-scroll]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.achievementScroll) || 1;
        achievementGallery.scrollBy({ left: direction * achievementGallery.clientWidth * 0.82, behavior: 'smooth' });
      });
    });
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  let frame = 0;
  let x = 0;
  let y = 0;
  const update = event => {
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty('--cursor-x', `${x}px`);
      document.documentElement.style.setProperty('--cursor-y', `${y}px`);
      document.body.classList.add('cursor-glow-visible');
      document.body.classList.toggle('cursor-over-action', Boolean(event.target.closest('a, button, summary, input, textarea')));
      frame = 0;
    });
  };
  window.addEventListener('pointermove', update, { passive: true });
  window.addEventListener('pointerleave', () => document.body.classList.remove('cursor-glow-visible', 'cursor-over-action'));
})();
