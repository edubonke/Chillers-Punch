import { productImageProps } from '../utils/productImages';
import React from 'react';
import { useInViewport } from '../hooks/useInViewport';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PRODUCTS } from '../data/chillersData';
import { getAccessibleForeground } from '../utils/chillersLogic';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { EditorialReveal, KineticHeadline } from './MotionControls';

export const ProductDiscoverySection: React.FC = () => {
  const [flagship, ...otherFlavours] = PRODUCTS;
  const flagshipInk = getAccessibleForeground(flagship.theme.bg);
  const { ref: sectionRef, inView } = useInViewport<HTMLElement>();
  const { getPolicyForViewport } = useMotionPreference();
  const policy = getPolicyForViewport(inView);
  const allowEntrance = policy.allowEntrance;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const flagshipCanY = useTransform(scrollYProgress, [0, 1], [16, -22]);
  const enableScrollParallax = policy.allowScrollParallax;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="product-discovery-heading"
      className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0b0b0d]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-spec text-xs font-semibold tracking-wider text-[#4b4b53] uppercase">
              The Chillers Punch Lineup · 440 ml Cans
            </p>
            <KineticHeadline
              as="h2"
              id="product-discovery-heading"
              className="font-display mt-1 text-4xl font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-5xl"
            >
              Four Distinct Pours
            </KineticHeadline>
          </div>

          <Link
            to="/products"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0b0b0d] underline decoration-[#e8561a] decoration-2 underline-offset-4 hover:text-[#a6380b]"
          >
            View Full Product Catalogue
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetric Editorial Gallery: Flagship Spread + Curated Lineup */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Flagship Highlight Spread (6 columns) */}
          <EditorialReveal className="lg:col-span-6">
            <article
              data-focus-surface={flagshipInk === '#0B0B0D' ? 'light' : 'dark'}
              className="group relative flex h-full flex-col justify-between overflow-hidden p-8 lg:p-10"
              style={{
                backgroundColor: flagship.theme.bg,
                color: flagshipInk,
              }}
            >
              <div data-contrast-surface style={{ backgroundColor: flagship.theme.bg }} className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span className="font-mono-spec uppercase">
                  01 · {flagship.isAlcoholic ? 'Alcoholic 18+' : 'Zero Alcohol'}
                </span>
                <span className="font-mono-spec uppercase">
                  {flagship.volume} · {flagship.abv}
                </span>
              </div>

              <motion.div
                style={enableScrollParallax ? { y: flagshipCanY } : undefined}
                className="relative z-10 my-8 flex items-center justify-center"
              >
                <img
                  {...productImageProps(flagship, "(min-width: 640px) 300px, 220px")}
                  alt={flagship.imageAlt}
                  loading="lazy"
                  className="h-72 w-auto -rotate-3 object-contain drop-shadow-[0_24px_30px_rgba(11,11,13,0.38)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1 sm:h-80"
                />
              </motion.div>

              <div data-contrast-surface style={{ backgroundColor: flagship.theme.bg }} className="relative z-20 border-t border-current/20 pt-5">
                <h3 className="font-display text-4xl leading-none font-extrabold uppercase sm:text-5xl">
                  {flagship.name}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed">
                  {flagship.description}
                </p>
                <Link
                  to={`/products/${flagship.slug}`}
                  className="group/link mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold underline underline-offset-4"
                >
                  Explore {flagship.name}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </EditorialReveal>

          {/* Secondary Flavours Editorial List/Plinth Column (6 columns) */}
          <div className="flex flex-col divide-y divide-[#0b0b0d]/15 border-y border-[#0b0b0d]/15 lg:col-span-6">
            {otherFlavours.map((product, index) => (
              <motion.article
                key={product.id}
                initial={allowEntrance ? { y: 12, opacity: 1 } : false}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                  delay: allowEntrance ? index * 0.05 : 0,
                  ease: MOTION_EASE.editorial,
                }}
                className="group grid items-center gap-6 py-6 sm:grid-cols-12"
              >
                <div
                  className="flex h-44 items-center justify-center overflow-hidden sm:col-span-4"
                  style={{ backgroundColor: product.theme.surface }}
                >
                  <img
                    {...productImageProps(product, "(min-width: 640px) 300px, 220px")}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
                  />
                </div>

                <div className="sm:col-span-8">
                  <div className="font-mono-spec flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4b4b53] uppercase">
                    <span>0{index + 2}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.isAlcoholic ? 'Alcoholic 18+' : 'Zero Alcohol'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.volume}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.abv}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-[#0b0b0d] uppercase">
                    {product.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3a3a42]">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.slug}`}
                    className="group/link mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold tracking-wider text-[#0b0b0d] uppercase underline decoration-[#e8561a] decoration-2 underline-offset-4 hover:text-[#a6380b]"
                  >
                    Open {product.shortName}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
