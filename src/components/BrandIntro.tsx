import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

export function BrandIntro({ reveal, finish }: { reveal: () => void; finish: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useGSAP(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: finish });
    intro
      .from('.intro-brand', { y: 90, opacity: 0, duration: 0.76 }, 0)
      .from('.intro-brand img', { scale: 0.6, rotation: -22, duration: 0.67 }, 0.07)
      .from('.intro-wave', { yPercent: 70, xPercent: -9, duration: 1, stagger: 0.09 }, 0)
      .to('.intro-brand', { y: -42, opacity: 0, ease: 'power2.in', duration: 0.36 }, 0.88)
      .to('.intro-wave', { yPercent: 92, xPercent: 8, stagger: 0.04, ease: 'power2.in', duration: 0.45 }, 0.94)
      .call(reveal, [], 1.08)
      .to(dialog, { opacity: 0, duration: 0.32, ease: 'power1.inOut' }, 1.08);

    return () => dialog.close();
  }, { scope: ref });

  return (
    <dialog ref={ref} className="brand-intro" aria-label="Welcome to WellHealth"
      onCancel={finish} onWheel={finish} onTouchMove={finish}>
      <svg className="intro-wave" aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="apricot" x1="0" x2="1" y1="0" y2=".35">
            <stop stopColor="#ffd29e" /><stop offset="1" stopColor="#fff1d9" />
          </linearGradient>
        </defs>
        <path fill="url(#apricot)" d="M0 165Q360 -35 760 95T1440 0V400H0Z" />
      </svg>
      <svg className="intro-wave" aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="orange" x1="0" x2=".92" y1="1" y2="0">
            <stop stopColor="#f69240" /><stop offset="1" stopColor="#ffdaab" stopOpacity=".24" />
          </linearGradient>
        </defs>
        <path fill="url(#orange)" d="M0 280Q300 64 700 146T1440 64V400H0Z" />
        <path stroke="white" strokeWidth="2" opacity=".7" fill="none" d="M0 255Q300 60 700 143T1440 35" />
      </svg>
      <div className="intro-brand"><img src="/wellhealth.svg" alt="" />WellHealth</div>
    </dialog>
  );
}
