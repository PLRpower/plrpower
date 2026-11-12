import { onMounted, onBeforeUnmount } from 'vue';

interface ScrollRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
}

/** Batch-reveals elements matching `selector` once when scrolled into view. */
export function useScrollReveal(selector: string, options: ScrollRevealOptions = {}) {
  const { y = 30, duration = 0.6, stagger } = options;
  let triggers: { kill: () => void }[] = [];

  onMounted(async () => {
    if (!import.meta.client) return;
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);

    triggers = ScrollTrigger.batch(selector, {
      onEnter: (elements) => {
        gsap.fromTo(
          elements,
          { opacity: 0, y },
          { opacity: 1, y: 0, duration, ease: 'power2.out', ...(stagger !== undefined ? { stagger } : {}) }
        );
      },
      start: 'top 88%',
      once: true
    });
  });

  onBeforeUnmount(() => {
    triggers.forEach(t => t.kill());
  });
}
