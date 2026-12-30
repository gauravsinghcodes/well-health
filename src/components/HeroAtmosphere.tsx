import { HERO_SLIDES, type HeroMotif } from '@/data/heroSlides';

type HeroAtmosphereProps = {
  activeIndex: number;
  motif: HeroMotif;
  accentColor: string;
  ambientWebp: string;
  ambientFallback: string;
  ambientGlowColor: string;
  bgLayerRef: React.RefObject<HTMLDivElement | null>;
  parallaxBackRef: React.RefObject<HTMLDivElement | null>;
  parallaxMidRef: React.RefObject<HTMLDivElement | null>;
};

export function HeroAtmosphere({
  activeIndex,
  motif,
  accentColor,
  ambientWebp,
  ambientFallback,
  ambientGlowColor,
  bgLayerRef,
  parallaxBackRef,
  parallaxMidRef,
}: HeroAtmosphereProps) {
  return (
    <div
      ref={bgLayerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Crossfading product-specific continuous radial environments */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.productSlug}
          className="absolute inset-0 transition-opacity duration-1000 ease-out"
          style={{
            background: slide.backgroundGradient,
            opacity: idx === activeIndex ? 1 : 0,
          }}
        />
      ))}

      {/* Subtle studio window directional light beam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(118deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.16) 40%, rgba(16,35,66,0.03) 100%)',
        }}
      />

      {/* Back Depth Layer: Soft peripheral ingredient/ritual ambiance + studio glow */}
      <div
        ref={parallaxBackRef}
        className="absolute inset-0 will-change-transform"
      >
        {/* Soft studio halo anchored behind product stage */}
        <div
          className="absolute left-[14%] sm:left-[18%] lg:left-[16%] top-[16%] h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full blur-3xl transition-colors duration-1000"
          style={{ backgroundColor: ambientGlowColor }}
        />

        {/* Peripheral natural ritual / ingredient vignette */}
        <div
          className="hidden sm:block absolute -left-16 bottom-12 h-[320px] w-[320px] lg:h-[380px] lg:w-[380px] opacity-[0.16] mix-blend-multiply transition-opacity duration-700"
          style={{
            maskImage:
              'radial-gradient(circle at 50% 50%, #000 18%, rgba(0,0,0,0.45) 52%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, #000 18%, rgba(0,0,0,0.45) 52%, transparent 78%)',
          }}
        >
          <picture>
            <source srcSet={ambientWebp} type="image/webp" />
            <img
              src={ambientFallback}
              alt=""
              width={1024}
              height={1024}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </picture>
        </div>
      </div>

      {/* Mid Depth Layer: Product-specific minimal editorial motifs */}
      <div
        ref={parallaxMidRef}
        className="absolute inset-0 will-change-transform"
      >
        {motif === 'water-ripples' && (
          <svg
            viewBox="0 0 800 800"
            className="absolute left-[-6%] lg:left-[3%] top-[8%] h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] opacity-40"
          >
            <circle
              cx="400"
              cy="400"
              r="185"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <circle
              cx="400"
              cy="400"
              r="255"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <circle
              cx="400"
              cy="400"
              r="328"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle cx="578" cy="244" r="5" fill="#FFFFFF" fillOpacity="0.8" />
            <circle cx="212" cy="512" r="3.5" fill={accentColor} fillOpacity="0.22" />
          </svg>
        )}

        {motif === 'botanical-leaves' && (
          <svg
            viewBox="0 0 700 700"
            className="absolute left-[-4%] lg:left-[5%] top-[6%] h-[520px] w-[520px] sm:h-[660px] sm:w-[660px] opacity-35"
          >
            <path
              d="M90 540 C190 420, 290 270, 520 120"
              fill="none"
              stroke={accentColor}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <ellipse
              cx="235"
              cy="370"
              rx="52"
              ry="20"
              transform="rotate(-38 235 370)"
              fill={accentColor}
              fillOpacity="0.08"
              stroke={accentColor}
              strokeOpacity="0.18"
            />
            <ellipse
              cx="350"
              cy="290"
              rx="46"
              ry="17"
              transform="rotate(24 350 290)"
              fill={accentColor}
              fillOpacity="0.06"
              stroke={accentColor}
              strokeOpacity="0.16"
            />
            <ellipse
              cx="438"
              cy="185"
              rx="38"
              ry="14"
              transform="rotate(-26 438 185)"
              fill={accentColor}
              fillOpacity="0.08"
              stroke={accentColor}
              strokeOpacity="0.16"
            />
          </svg>
        )}

        {motif === 'champagne-prism' && (
          <svg
            viewBox="0 0 720 720"
            className="absolute left-[-4%] lg:left-[4%] top-[8%] h-[520px] w-[520px] sm:h-[660px] sm:w-[660px] opacity-45"
          >
            <circle
              cx="360"
              cy="360"
              r="240"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <path
              d="M160 510 Q 360 220 560 150"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
            <circle
              cx="360"
              cy="360"
              r="305"
              fill="none"
              stroke="#C5A46D"
              strokeOpacity="0.14"
              strokeWidth="0.9"
              strokeDasharray="3 7"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
