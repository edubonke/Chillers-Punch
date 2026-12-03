import React from 'react';
import { FlavourId } from '../data/chillersData';
import { useInViewport } from '../hooks/useInViewport';
import { useMotionPreference } from '../context/MotionPreferenceContext';

interface FlavourEnvironmentBackdropProps {
  flavourId: FlavourId;
  variant?: 'hero' | 'explorer' | 'detail';
}

/**
 * Packaging-derived visual universe layers with self-managed viewport,
 * document-visibility, pause-control, and reduced-motion pausing.
 */
export const FlavourEnvironmentBackdrop: React.FC<FlavourEnvironmentBackdropProps> = ({
  flavourId,
  variant = 'hero',
}) => {
  const isHero = variant === 'hero';
  const { ref, inView } = useInViewport<HTMLDivElement>();
  const { getPolicyForViewport } = useMotionPreference();
  const policy = getPolicyForViewport(inView);
  const pauseClass = policy.allowAmbient ? '' : 'env-paused';
  const ambientAttr = policy.allowAmbient ? 'true' : 'false';

  if (flavourId === 'peach-and-mango') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-motion-layer="backdrop"
        data-flavour-world="peach-and-mango"
        data-ambient-active={ambientAttr}
        className={`pointer-events-none absolute inset-0 overflow-hidden ${pauseClass}`}
      >
        {/* Warm Tropical Amber Radial Sunburst with Slow Sway */}
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className="ambient-layer ambient-peach-sunburst absolute inset-0 h-full w-full"
        >
          <g transform={isHero ? 'translate(760, 410)' : 'translate(340, 400)'}>
            {[0, 28, 56, 84, 112, 140, 168, 196, 224, 252, 280, 308, 334].map((angle, i) => (
              <polygon
                key={angle}
                points="0,0 -95,-980 95,-980"
                transform={`rotate(${angle})`}
                fill={i % 2 === 0 ? '#C8420E' : '#F7C61F'}
                fillOpacity={i % 2 === 0 ? 0.24 : 0.22}
              />
            ))}
          </g>
        </svg>

        {/* Official Wave Texture Anchoring Base */}
        <img
          src="/assets/official/wave-peach.webp"
          alt=""
          loading={isHero ? 'eager' : 'lazy'}
          className="ambient-layer ambient-drift absolute bottom-0 left-0 h-56 w-full object-cover opacity-20 mix-blend-multiply"
        />

        {/* Packaging-Derived Cyan & Gold Diagonal Ribbons */}
        <div
          data-motion-layer="motif"
          className={`ambient-layer ambient-peach-ribbon absolute h-16 w-[140%] -rotate-6 bg-[#38bdf8] opacity-90 sm:h-24 ${
            isHero ? '-right-24 bottom-12 sm:bottom-16' : '-left-20 top-12'
          }`}
        />
        <div
          data-motion-layer="motif"
          className={`ambient-layer ambient-peach-ribbon absolute h-4 w-[140%] -rotate-6 bg-[#f7c61f] opacity-95 ${
            isHero ? '-right-24 bottom-8 sm:bottom-12' : '-left-20 top-8'
          }`}
          style={{ animationDelay: '-3s' }}
        />

        {/* Scoped Halftone Energy Mask Behind Product Axis */}
        <div
          className="halftone-dots-lg halftone-radial-mask ambient-layer ambient-drift absolute inset-0 opacity-20"
          style={{ color: '#0b0b0d' }}
        />

        {/* Crisp Vertical Packaging Stripes on Outer Edge */}
        <div
          className="comic-stripes absolute top-0 right-0 hidden h-full w-24 opacity-15 lg:block"
          style={{ color: '#0b0b0d' }}
        />
      </div>
    );
  }

  if (flavourId === 'ice-citrus-twist') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-motion-layer="backdrop"
        data-flavour-world="ice-citrus-twist"
        data-ambient-active={ambientAttr}
        className={`pointer-events-none absolute inset-0 overflow-hidden ${pauseClass}`}
      >
        {/* Arctic Crystalline Geometric Facets & Ice Shards */}
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className="ambient-layer ambient-ice-shards absolute inset-0 h-full w-full"
        >
          <polygon points="0,0 520,0 260,460 0,310" fill="#0D1B4C" fillOpacity="0.62" />
          <polygon points="520,0 1040,0 710,360" fill="#7CD0F4" fillOpacity="0.18" />
          <polygon points="710,360 1200,80 1200,620 820,560" fill="#0D1B4C" fillOpacity="0.48" />
          <polygon points="180,800 620,420 920,800" fill="#DCE8F5" fillOpacity="0.16" />
          <polygon points="880,140 1200,0 1200,260" fill="#FFFFFF" fillOpacity="0.12" />
        </svg>

        {/* Crisp Glacial Refraction Polylines */}
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className="ambient-layer ambient-ice-lines absolute inset-0 h-full w-full"
        >
          <polyline
            points="160,780 560,290 1120,120"
            fill="none"
            stroke="#7CD0F4"
            strokeWidth="3"
            strokeOpacity="0.6"
          />
          <polyline
            points="320,800 720,380 1180,540"
            fill="none"
            stroke="#DCE8F5"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />
        </svg>

        {/* Official Ice Wave Texture */}
        <img
          src="/assets/official/wave-ice.webp"
          alt=""
          loading={isHero ? 'eager' : 'lazy'}
          className="ambient-layer ambient-drift absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
        />

        {/* Crisp Ice-Cyan Accent Plane */}
        <div
          data-motion-layer="motif"
          className={`ambient-layer ambient-ice-shards absolute h-64 w-64 rotate-12 border border-[#7cd0f4]/35 bg-[#7cd0f4]/10 sm:h-96 sm:w-96 ${
            isHero ? 'top-12 right-[12%]' : 'bottom-8 left-[8%]'
          }`}
          style={{ animationDelay: '-6s' }}
        />
      </div>
    );
  }

  if (flavourId === 'mzansi-sunrise') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-motion-layer="backdrop"
        data-flavour-world="mzansi-sunrise"
        data-ambient-active={ambientAttr}
        className={`pointer-events-none absolute inset-0 overflow-hidden ${pauseClass}`}
      >
        {/* Layered Sunset Horizon Bands with Subtle Vertical Breathe */}
        <div className="ambient-layer ambient-sunrise-horizon absolute inset-x-0 bottom-0 h-[56%] bg-[#8f1123]/65" />
        <div
          className="ambient-layer ambient-sunrise-horizon absolute inset-x-0 bottom-0 h-[34%] bg-[#5c0815]/75"
          style={{ animationDelay: '-4s' }}
        />
        <div
          data-motion-layer="motif"
          className="ambient-layer ambient-sunrise-horizon absolute inset-x-0 bottom-[34%] h-2 bg-[#f7798e]/45"
        />
        <div
          data-motion-layer="motif"
          className="ambient-layer ambient-sunrise-horizon absolute inset-x-0 bottom-[56%] h-1 bg-[#f7c61f]/40"
        />

        {/* Sunset Halo Behind Product horizon */}
        <div
          className={`ambient-layer ambient-sunrise-halo absolute h-72 w-72 rounded-full bg-[#f7798e]/30 sm:h-[440px] sm:w-[440px] ${
            isHero
              ? 'bottom-[18%] left-1/2 -translate-x-1/2 lg:left-[62%]'
              : 'bottom-[14%] left-[12%]'
          }`}
        />

        {/* Packaging-Derived Tropical Palm Silhouettes with Gentle Sway */}
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMax slice"
          className="ambient-layer ambient-sunrise-palms absolute inset-x-0 bottom-0 h-64 w-full text-[#0b0b0d] opacity-80 sm:h-80"
        >
          <path
            fill="currentColor"
            d="M110,600 C120,470 135,380 155,305 C95,295 45,320 10,360 C55,300 105,270 160,280 C120,230 65,215 15,235 C75,195 140,210 175,260 C165,205 185,155 235,130 C205,175 195,220 200,268 C250,225 310,225 355,255 C305,245 250,255 208,295 C265,305 315,340 340,395 C295,350 245,325 190,320 C172,400 158,490 150,600 Z"
          />
          <path
            fill="currentColor"
            d="M1065,600 C1050,485 1035,405 1015,340 C965,335 915,360 885,395 C925,345 970,320 1015,322 C985,275 935,260 890,275 C945,240 1005,255 1035,305 C1030,250 1055,205 1105,180 C1070,220 1060,265 1062,310 C1110,275 1165,280 1200,310 L1200,335 C1155,315 1105,320 1062,348 C1048,425 1035,510 1028,600 Z"
          />
        </svg>

        <img
          src="/assets/official/wave-sunrise.webp"
          alt=""
          loading={isHero ? 'eager' : 'lazy'}
          className="ambient-layer ambient-drift absolute bottom-0 left-0 h-44 w-full object-cover opacity-20 mix-blend-multiply"
        />
      </div>
    );
  }

  /* Tequila Sunrise Zero: Clean Architectural Brushed Silver Sheen & Crimson Slash */
  const slashOnRight = variant === 'hero' || variant === 'explorer';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-motion-layer="backdrop"
      data-flavour-world="tequila-sunrise-zero"
      data-ambient-active={ambientAttr}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${pauseClass}`}
    >
      <div className="brushed-silver-sheen ambient-layer ambient-zero-sheen absolute inset-0 opacity-75" />

      {/* Clean Geometric Tonal Field Keeping Editorial Typography Crisp */}
      <div
        className={`absolute top-0 h-full w-full bg-white/75 lg:w-7/12 ${
          slashOnRight ? 'left-0' : 'right-0'
        }`}
      />

      {/* Sharp Crimson Packaging Slash Anchored Behind Can Axis (faded out at ledger strips) */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 11%, black 85%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 11%, black 85%, transparent 100%)',
        }}
      >
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          className="ambient-layer ambient-zero-slash absolute inset-0 h-full w-full opacity-25 lg:opacity-100"
        >
          <polygon
            points={slashOnRight ? '690,800 960,0 1055,0 785,800' : '110,800 380,0 475,0 205,800'}
            fill="#D92038"
            fillOpacity="0.92"
          />
          <polygon
            points={slashOnRight ? '805,800 1075,0 1095,0 825,800' : '225,800 495,0 515,0 245,800'}
            fill="#0B0B0D"
            fillOpacity="0.85"
          />
        </svg>
      </div>

      {/* Architectural Horizontal Hairlines */}
      <div className="ambient-layer ambient-zero-sheen absolute inset-x-0 top-1/3 h-px bg-[#0b0b0d]/12" />
      <div
        className="ambient-layer ambient-zero-sheen absolute inset-x-0 bottom-1/4 h-px bg-[#0b0b0d]/12"
        style={{ animationDelay: '-6s' }}
      />
    </div>
  );
};
