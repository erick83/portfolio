// Smooth GPU-composited scroll parallax respecting prefers-reduced-motion
let rafId: number | null = null;

function applyParallax() {
  const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]');
  if (!nodes.length) return;

  const viewportH = window.innerHeight || 900;

  nodes.forEach((node) => {
    const speed = parseFloat(node.dataset.parallax || '0');
    if (!speed) return;
    const rect = node.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const delta = (center - viewportH / 2) / viewportH;
    const offset = Math.max(-28, Math.min(28, delta * speed * 42));
    node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  });
}

function scheduleParallax() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = null;
    applyParallax();
  });
}

export function initParallax() {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) {
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((n) => {
      n.style.transform = '';
    });
    return;
  }

  applyParallax();
  window.addEventListener('scroll', scheduleParallax, { passive: true });
  window.addEventListener('resize', scheduleParallax, { passive: true });

  return () => {
    window.removeEventListener('scroll', scheduleParallax);
    window.removeEventListener('resize', scheduleParallax);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}

export function initAccordions() {
  document.querySelectorAll<HTMLElement>('.index-accordion-item').forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>('[data-accordion-trigger]');
    if (!trigger || trigger.dataset.bound === 'true') return;
    trigger.dataset.bound = 'true';
    trigger.addEventListener('click', () => {
      const expanded = item.getAttribute('data-expanded') === 'true';
      item.setAttribute('data-expanded', expanded ? 'false' : 'true');
      trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    });
  });
}
