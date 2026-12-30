import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';

gsap.registerPlugin(useGSAP);
gsap.config({ autoSleep: 30 });
export { gsap, useGSAP };

export const motionAllowed = '(prefers-reduced-motion: no-preference)';

const motionPreference = window.matchMedia(motionAllowed);
function watchMotion(update: () => void) {
  motionPreference.addEventListener('change', update);
  return () => motionPreference.removeEventListener('change', update);
}

export function useMotionAllowed() {
  return useSyncExternalStore(watchMotion, () => motionPreference.matches);
}

// Let the browser report visibility changes instead of polling on scroll or on every frame.
export function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden && !document.querySelector('dialog[open]'));
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current!);
    // All dialogs, including mobile navigation, cover the page while open.
    const dialogs = new MutationObserver(update);
    dialogs.observe(document.body, { subtree: true, attributeFilter: ['open'] });
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      dialogs.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [ref]);
  return visible;
}

// Reveal a section once as it enters from below. Leave direct anchor jumps visible.
export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const motion = useMotionAllowed();
  useGSAP(() => {
    const section = ref.current;
    if (!section || !motion) return;
    const reveal = gsap.from(section.children, {
      paused: true, immediateRender: false, y: 20, opacity: 0.25,
      duration: 0.52, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity',
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (entry.boundingClientRect.top > window.innerHeight * 0.65) reveal.play();
    }, { rootMargin: '0px 0px 24px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, { scope: ref, dependencies: [motion], revertOnUpdate: true });
  return ref;
}

// Scope each animation to the mounted element. GSAP reverts inline styles on
// interruption, including React Strict Mode remounts and preference changes.
export function useEntrance<T extends HTMLElement>(kind: 'panel' | 'drawer' | 'menu' | 'content' = 'content') {
  const ref = useRef<T>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionAllowed, () => {
      const from = {
        panel: { y: 14, scale: 0.99 },
        drawer: { xPercent: 100 },
        menu: { y: -8 },
        content: { y: 10 },
      }[kind];
      gsap.from(ref.current, {
        ...from, opacity: kind === 'drawer' ? 1 : 0.35,
        duration: kind === 'drawer' ? 0.32 : 0.24, ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return ref;
}
