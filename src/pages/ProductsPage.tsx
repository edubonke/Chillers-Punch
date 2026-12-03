import { productImageProps } from '../utils/productImages';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/chillersData';
import { getAccessibleForeground } from '../utils/chillersLogic';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE } from '../motion/motionTokens';
import { FlavourEnvironmentBackdrop } from '../components/FlavourEnvironmentBackdrop';
import { KineticHeadline } from '../components/MotionControls';

type CategoryFilter = 'all' | 'alcoholic' | 'zero';

export const ProductsPage: React.FC = () => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const { policy, isTouchDevice } = useMotionPreference();
  const allowEntrance = policy.allowEntrance;

  const visibleProducts = PRODUCTS.filter((product) => {
    if (filter === 'alcoholic') return product.isAlcoholic;
    if (filter === 'zero') return !product.isAlcoholic;
    return true;
  });

  return (
    <div className="bg-[#f7f6f2]">
      {/* Editorial Catalogue Header */}
      <section
        data-focus-surface="dark"
        className="border-b border-white/15 bg-[#0b0b0d] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#f7c61f] uppercase">
                The Collection · 440 ml Cans
              </p>
              <KineticHeadline
                as="h1"
                className="font-display mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl"
              >
                Chillers Punch Products
              </KineticHeadline>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
              Three 5% Alc/Vol ready-to-drink spirit coolers strictly for adults 18+, alongside
              our 0.0% Tequila Sunrise Zero Alcohol pour.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="mt-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter products by alcohol content"
          >
            {(
              [
                { id: 'all', label: 'All Products (4)' },
                { id: 'alcoholic', label: 'Spirit Coolers · 5% Vol (3)' },
                { id: 'zero', label: 'Zero Alcohol · 0.0% Vol (1)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`min-h-[44px] cursor-pointer px-4 py-2 text-xs font-bold uppercase transition-colors active:scale-[0.98] sm:whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#f7c61f] text-[#0b0b0d]'
                    : 'border border-white/30 bg-transparent text-white hover:border-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            data-contrast-surface
            className="font-mono-spec mt-4 bg-[#0b0b0d] text-xs font-semibold tracking-wider text-neutral-300 uppercase"
          >
            Showing {visibleProducts.length} of {PRODUCTS.length} Chillers Punch products
          </p>
        </div>
      </section>

      {/* Alternating Full-Width Editorial Showcase */}
      <section className="divide-y divide-[#0b0b0d]/15 border-b border-[#0b0b0d]/15">
        {visibleProducts.map((product, index) => {
          const isReversed = index % 2 === 1;
          const stageInk = getAccessibleForeground(product.theme.bg);
          const usesDarkInk = stageInk === '#0B0B0D';
          const restRotate = index % 2 === 0 ? -3 : 2;

          return (
            <motion.article
              key={product.id}
              initial={allowEntrance ? { y: 12, opacity: 1 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                delay: allowEntrance ? index * 0.04 : 0,
                ease: MOTION_EASE.snappy,
              }}
              className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-12"
            >
              {/* Flavour-World Can Backdrop Column */}
              <div
                className={`group relative flex min-h-[320px] items-center justify-center overflow-hidden p-10 sm:min-h-[380px] lg:col-span-6 ${
                  isReversed ? 'lg:order-2' : ''
                }`}
                style={{
                  backgroundColor: product.theme.bg,
                  color: stageInk,
                }}
              >
                <FlavourEnvironmentBackdrop flavourId={product.id} variant="detail" />
                <span data-contrast-surface style={{ backgroundColor: product.theme.bg }} className="font-mono-spec absolute top-6 left-6 z-20 px-2 py-1 text-xs font-bold uppercase">
                  0{index + 1} · {product.volume}
                </span>
                <motion.img
                  {...productImageProps(product, "(min-width: 640px) 300px, 220px")}
                  alt={product.imageAlt}
                  initial={allowEntrance ? { scale: 0.96, rotate: restRotate } : false}
                  animate={{ scale: 1, rotate: restRotate }}
                  whileHover={
                    !allowEntrance || isTouchDevice
                      ? undefined
                      : { scale: 1.06, y: -8, rotate: 0 }
                  }
                  transition={{
                    duration: allowEntrance ? MOTION_DURATIONS.component : 0,
                    ease: MOTION_EASE.snappy,
                  }}
                  className="relative z-10 h-64 w-auto object-contain drop-shadow-[0_24px_30px_rgba(11,11,13,0.4)] sm:h-80"
                />
              </div>

              {/* Unboxed Editorial Information Column */}
              <div
                className={`flex flex-col justify-between bg-[#f7f6f2] px-4 py-10 sm:px-10 lg:col-span-6 lg:py-14 ${
                  isReversed ? 'lg:order-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase ${
                        product.isAlcoholic
                          ? 'bg-[#0b0b0d] text-white'
                          : 'bg-[#f7c61f] text-[#0b0b0d]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {product.isAlcoholic ? 'Alcoholic · 18+ Only' : 'Non-Alcoholic · 0.0%'}
                    </span>
                    <span className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
                      {product.abv} · {product.volume}
                    </span>
                  </div>

                  <h2 className="font-display mt-4 text-4xl leading-[0.9] font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-5xl">
                    {product.name}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#2b2b33]">
                    {product.description}
                  </p>

                  <p className="mt-4 font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
                    Tasting Profile: {product.tastingNotes.join(' · ')}
                  </p>

                  {product.caffeineNotice && (
                    <p className="mt-4 inline-flex items-center gap-2 border border-[#0b0b0d]/20 bg-white px-3 py-2 text-xs font-semibold text-[#0b0b0d]">
                      <Info className="h-4 w-4 shrink-0 text-[#d92038]" aria-hidden="true" />
                      {product.caffeineNotice}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0b0b0d]/15 pt-6">
                  <Link
                    to={`/products/${product.slug}`}
                    className={`group inline-flex min-h-[46px] items-center gap-2 px-6 py-2.5 text-xs font-bold tracking-wider uppercase sm:whitespace-nowrap transition-colors active:scale-[0.98] ${
                      usesDarkInk
                        ? 'bg-[#0b0b0d] text-white hover:bg-[#e8561a] hover:text-[#0b0b0d]'
                        : 'bg-[#0b0b0d] text-white hover:bg-[#135796]'
                    }`}
                  >
                    View {product.shortName}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Clean Editorial Specification Index */}
      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
            Quick Comparison
          </p>
          <KineticHeadline
            as="h2"
            className="font-display mt-1 text-3xl font-extrabold text-[#0b0b0d] uppercase sm:text-4xl"
          >
            Product Specifications
          </KineticHeadline>

          <div
            tabIndex={0}
            role="region"
            aria-label="Product specifications comparison table"
            className="mt-6 overflow-x-auto border-y border-[#0b0b0d]/20 bg-white"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#0b0b0d] bg-[#0b0b0d] text-xs font-bold text-white uppercase">
                  <th scope="col" className="px-5 py-3.5">
                    Product
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Classification
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Can Volume
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Alcohol Content
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Age Restriction
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0b0b0d]/10">
                {PRODUCTS.map((item) => (
                  <tr key={item.id} className="hover:bg-[#f7f6f2]">
                    <td className="px-5 py-4 font-bold text-[#0b0b0d]">
                      <Link to={`/products/${item.slug}`} className="underline underline-offset-4">
                        {item.name}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-[#3a3a42]">{item.category}</td>
                    <td className="font-mono-spec px-5 py-4 font-semibold">{item.volume}</td>
                    <td className="font-mono-spec px-5 py-4 font-semibold">{item.abv}</td>
                    <td className="px-5 py-4 font-semibold">
                      {item.isAlcoholic ? '18+ Only' : 'Non-Alcoholic (0.0%)'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
