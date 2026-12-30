(() => {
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
