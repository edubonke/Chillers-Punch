import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OurStorySection } from '../components/OurStorySection';
import { ForTheChillersSection } from '../components/ForTheChillersSection';
import { SipNChillSection } from '../components/SipNChillSection';
import { StockistsSection } from '../components/StockistsSection';
import { CAMPAIGNS } from '../data/chillersData';
import { EditorialReveal, KineticHeadline } from '../components/MotionControls';

export const OurStoryPage: React.FC = () => {
  return (
    <div>
      <section className="border-b border-[#0b0b0d]/15 bg-[#f7f6f2] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid min-w-0 max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#c8420e] uppercase">
              Our Story · Chillers Punch
            </p>
            <KineticHeadline
              as="h1"
              className="font-display mt-2 min-w-0 [overflow-wrap:anywhere] text-[clamp(2rem,10vw,3rem)] leading-[0.92] font-extrabold tracking-tight text-[#0b0b0d] uppercase sm:text-6xl lg:text-7xl"
            >
              From Humble Beginnings to Mzansi Shelves
            </KineticHeadline>
          </div>
          <EditorialReveal delay={0.1} className="min-w-0 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#2b2b33] sm:text-lg">
              Chillers Punch represents the journey, the support, the inclusiveness, the possibility,
              and the power of standing in something together—a South African brand built alongside
              Podcast and Chill and carried forward by entrepreneurship.
            </p>
          </EditorialReveal>
        </div>
      </section>

      <OurStorySection />

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono-spec text-xs font-semibold text-[#4b4b53] uppercase">
            Timeline
          </p>
          <KineticHeadline
            as="h2"
            className="font-display mt-1 text-3xl font-extrabold text-[#0b0b0d] uppercase sm:text-4xl"
          >
            Key Brand Milestones
          </KineticHeadline>

          <div className="mt-8 divide-y divide-[#0b0b0d]/15 border-y border-[#0b0b0d]/15">
            {CAMPAIGNS.map((item, idx) => (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <article className="grid min-w-0 grid-cols-1 gap-4 py-7 [overflow-wrap:anywhere] md:grid-cols-12 md:items-baseline">
                  <div className="font-mono-spec text-xs font-bold text-[#c8420e] uppercase md:col-span-3">
                    0{idx + 1} · {item.year} · {item.category}
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-[#0b0b0d] uppercase md:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3a3a42] md:col-span-5">
                    {item.summary}
                  </p>
                </article>
              </EditorialReveal>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/for-the-chillers"
              className="inline-flex min-h-[48px] max-w-full items-center gap-2 bg-[#0b0b0d] px-6 py-3 text-sm font-bold text-white uppercase transition-[background-color,color,transform] duration-200 hover:bg-[#e8561a] hover:text-[#0b0b0d] active:scale-[0.985]"
            >
              Explore For the Chillers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ForTheChillersPage: React.FC = () => {
  return (
    <div>
      <section className="border-b border-[#0b0b0d]/15 bg-[#e8561a] px-4 py-16 text-[#0b0b0d] sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-spec inline-block bg-[#0b0b0d] px-3 py-1 text-xs font-semibold tracking-widest text-[#f7c61f] uppercase">
              Community &amp; Culture · 18+
            </p>
            <KineticHeadline
              as="h1"
              className="font-display mt-3 text-5xl leading-[0.88] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl"
            >
              For The Chillers
            </KineticHeadline>
          </div>
          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed font-medium text-[#0b0b0d] sm:text-lg">
              Celebrating South African culture, national broadcast partnerships including Big Brother
              Mzansi Season 5, brand ambassadors, and festive community initiatives.
            </p>
          </EditorialReveal>
        </div>
      </section>
      <ForTheChillersSection />
    </div>
  );
};

export const SipNChillPage: React.FC = () => {
  return (
    <div>
      <section
        data-focus-surface="dark"
        className="border-b border-white/15 bg-[#0d1b4c] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#b3e8ff] uppercase">
              Media Hub · Podcast and Chill with MacG
            </p>
            <KineticHeadline
              as="h1"
              className="font-display mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl"
            >
              Sip N&apos; Chill
            </KineticHeadline>
          </div>
          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-200 sm:text-lg">
              Where Chillers Punch meets Podcast and Chill with MacG. Videos load strictly on click
              with zero autoplay.
            </p>
          </EditorialReveal>
        </div>
      </section>
      <SipNChillSection />
    </div>
  );
};

export const StockistsPage: React.FC = () => {
  return (
    <div>
      <section
        data-focus-surface="dark"
        className="border-b border-white/15 bg-[#0b0b0d] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#f7c61f] uppercase">
              Retail &amp; Distribution · Southern Africa
            </p>
            <KineticHeadline
              as="h1"
              className="font-display mt-2 text-5xl leading-[0.88] font-extrabold tracking-tight uppercase sm:text-6xl lg:text-7xl"
            >
              Where To Buy
            </KineticHeadline>
          </div>
          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
              Confirmed retail and wholesale distribution partners across South Africa, Botswana,
              Namibia, Eswatini, and Lesotho.
            </p>
          </EditorialReveal>
        </div>
      </section>
      <StockistsSection />
    </div>
  );
};
