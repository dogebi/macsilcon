// 화면에 들어오는 칩 이미지를 스크롤 진행도에 맞춰 원근감 있게 펼친다.
import './scroll-unfold.css';

export function mountScrollUnfold(root) {
  if (!('IntersectionObserver' in window)) return;
  const frames = [...root.querySelectorAll('.scene-image-frame')];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  let request = 0;

  function paint(frame) {
    const row = frame.closest('.generation-scene');
    const top = row.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.96 - top) / (window.innerHeight * 0.64)));
    const eased = progress * progress * (3 - 2 * progress);
    frame.style.setProperty('--unfold', eased.toFixed(4));
  }
  function schedule() {
    if (request || motion.matches) return;
    request = window.requestAnimationFrame(() => {
      request = 0;
      visible.forEach(paint);
    });
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const frame = entry.target.querySelector('.scene-image-frame');
      if (entry.isIntersecting) visible.add(frame);
      else { visible.delete(frame); if (!motion.matches) paint(frame); }
    }
    schedule();
  }, { rootMargin: '100px 0px' });

  function configure() {
    observer.disconnect();
    visible.clear();
    window.cancelAnimationFrame(request);
    request = 0;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    for (const frame of frames) {
      if (motion.matches) {
        frame.classList.remove('scroll-unfold');
        frame.style.removeProperty('--unfold');
      } else {
        paint(frame);
        frame.classList.add('scroll-unfold');
        observer.observe(frame.closest('.generation-scene'));
      }
    }
    if (!motion.matches) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }
  }
  motion.addEventListener('change', configure);
  configure();
}
